import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  LineProtocolErrorSchema,
  LineProtocolLengthErrorSchema,
  WritePrecisionSchema,
  AuthorizationErrorResponse,
  GeneralServerErrorResponse,
  InternalServerErrorResponse,
  ResourceNotFoundErrorResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const writeHandler = new Hono().post(
  '/write',
  describeRoute({
    operationId: 'PostWrite',
    tags: ['Data I/O endpoints', 'Write'],
    summary: 'Write data',
    description:
      'Writes data to a bucket.\n\nUse this endpoint to send data in [line protocol](https://docs.influxdata.com/influxdb/latest/reference/syntax/line-protocol/) format to InfluxDB.\n\n#### InfluxDB Cloud\n\n- Does the following when you send a write request:\n\n  1. Validates the request and queues the write.\n  2. If queued, responds with _success_ (HTTP `2xx` status code); _error_ otherwise.\n  3. Handles the delete asynchronously and reaches eventual consistency.\n\n  To ensure that InfluxDB Cloud handles writes and deletes in the order you request them,\n  wait for a success response (HTTP `2xx` status code) before you send the next request.\n\n  Because writes and deletes are asynchronous, your change might not yet be readable\n  when you receive the response.\n\n#### InfluxDB OSS\n\n- Validates the request and handles the write synchronously.\n- If all points were written successfully, responds with HTTP `2xx` status code;\n  otherwise, returns the first line that failed.\n\n#### Required permissions\n\n- `write-buckets` or `write-bucket BUCKET_ID`.\n\n *`BUCKET_ID`* is the ID of the destination bucket.\n\n#### Rate limits (with InfluxDB Cloud)\n\n`write` rate limits apply.\nFor more information, see [limits and adjustable quotas](https://docs.influxdata.com/influxdb/cloud/account-management/limits/).\n\n#### Related guides\n\n- [Write data with the InfluxDB API](https://docs.influxdata.com/influxdb/latest/write-data/developer-tools/api)\n- [Optimize writes to InfluxDB](https://docs.influxdata.com/influxdb/latest/write-data/best-practices/optimize-writes/)\n- [Troubleshoot issues writing data](https://docs.influxdata.com/influxdb/latest/write-data/troubleshoot/)\n',
    responses: {
      '204': {
        description:
          'Success.\n\n#### InfluxDB Cloud\n\n- Validated and queued the request.\n- Handles the write asynchronously - the write might not have completed yet.\n\n#### InfluxDB OSS\n\n- Successfully wrote all points in the batch.\n\n#### Related guides\n\n- [How to check for write errors](https://docs.influxdata.com/influxdb/latest/write-data/troubleshoot/)\n',
      },
      '400': {
        description:
          "Bad request. The response body contains detail about the error.\n\nInfluxDB returns this error if the line protocol data in the request is malformed.\nThe response body contains the first malformed line in the data, and indicates what was expected.\nFor partial writes, the number of points written and the number of points rejected are also included.\nFor more information, check the `rejected_points` measurement in your `_monitoring` bucket.\n\n#### InfluxDB Cloud\n\n- Returns this error for bucket schema conflicts.\n\n#### InfluxDB OSS\n\n- Returns this error if the `org` parameter or `orgID` parameter doesn't match an organization.\n",
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(LineProtocolErrorSchema)),
            examples: {
              measurementSchemaFieldTypeConflict: {
                summary: '(Cloud) field type conflict thrown by an explicit bucket schema',
                value: {
                  code: 'invalid',
                  message:
                    'partial write error (2 written): unable to parse \'air_sensor,service=S1,sensor=L1 temperature="90.5",humidity=70.0 1632850122\': schema: field type for field "temperature" not permitted by schema; got String but expected Float',
                },
              },
              orgNotFound: {
                summary: '(OSS) organization not found',
                value: {
                  code: 'invalid',
                  message: 'failed to decode request body: organization not found',
                },
              },
            },
          },
        },
      },
      '401': AuthorizationErrorResponse,
      '404': ResourceNotFoundErrorResponse,
      '413': {
        description:
          'The request payload is too large.\nInfluxDB rejected the batch and did not write any data.\n\n#### InfluxDB Cloud:\n\n - Returns this error if the payload exceeds the 50MB size limit.\n - Returns `Content-Type: text/html` for this error.\n\n#### InfluxDB OSS:\n\n - Returns this error only if the [Go (golang) `ioutil.ReadAll()`](https://pkg.go.dev/io/ioutil#ReadAll) function raises an error.\n - Returns `Content-Type: application/json` for this error.\n',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(LineProtocolLengthErrorSchema)),
            examples: {
              dataExceedsSizeLimitOSS: {
                summary: 'InfluxDB OSS response',
                value:
                  '{"code":"request too large","message":"unable to read data: points batch is too large"}\n',
              },
            },
          },
          'text/html': {
            schema: resolver(toStandardSchemaV1(Type.String())),
            examples: {
              dataExceedsSizeLimit: {
                summary: 'InfluxDB Cloud response',
                value:
                  '<html>\n  <head><title>413 Request Entity Too Large</title></head>\n  <body>\n    <center><h1>413 Request Entity Too Large</h1></center>\n    <hr>\n    <center>nginx</center>\n  </body>\n</html>\n',
              },
            },
          },
        },
      },
      '429': {
        description:
          "Too many requests.\n\n#### InfluxDB Cloud\n\n  - Returns this error if a **read** or **write** request exceeds your plan's [adjustable service quotas](https://docs.influxdata.com/influxdb/cloud/account-management/limits/#adjustable-service-quotas)\n    or if a **delete** request exceeds the maximum [global limit](https://docs.influxdata.com/influxdb/cloud/account-management/limits/#global-limits).\n  - For rate limits that reset automatically, returns a `Retry-After` header that describes when to try the write again.\n  - For limits that can't reset (for example, **cardinality limit**), doesn't return a `Retry-After` header.\n\n  Rates (data-in (writes), queries (reads), and deletes) accrue within a fixed five-minute window.\n  Once a rate limit is exceeded, InfluxDB returns an error response until the current five-minute window resets.\n\n#### InfluxDB OSS\n\n  - Doesn't return this error.\n",
        headers: {
          'Retry-After': {
            description:
              'Non-negative decimal integer indicating seconds to wait before retrying the request.',
            schema: { type: 'integer', format: 'int32' },
          },
        },
      },
      '500': InternalServerErrorResponse,
      '503': {
        description:
          'Service unavailable.\n\n- Returns this error if\n  the server is temporarily unavailable to accept writes.\n- Returns a `Retry-After` header that describes when to try the write again.\n',
        headers: {
          'Retry-After': {
            description:
              'Non-negative decimal integer indicating seconds to wait before retrying the request.',
            schema: { type: 'integer', format: 'int32' },
          },
        },
      },
      default: GeneralServerErrorResponse,
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        org: Type.String({ description: 'The organization name or ID.' }),
        orgID: Type.Optional(Type.String()),
        bucket: Type.String({ description: 'The bucket name or ID.' }),
        precision: Type.Optional(WritePrecisionSchema),
      }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'zap-trace-span': Type.Optional(Type.String()),
        'content-encoding': Type.Optional(
          Type.Union([Type.Literal('gzip'), Type.Literal('identity')], {
            description:
              'Content coding.\nUse `gzip` for compressed data or `identity` for unmodified, uncompressed data.\n',
            default: 'identity',
          }),
        ),
        'content-type': Type.Optional(
          Type.Union([Type.Literal('text/plain'), Type.Literal('text/plain; charset=utf-8')], {
            description:
              '`text/plain` is the content type for line protocol. `UTF-8` is the default character set.\n',
            default: 'text/plain; charset=utf-8',
          }),
        ),
        'content-length': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        accept: Type.Optional(
          Type.Literal('application/json', {
            description: 'Error content type.',
            default: 'application/json',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
