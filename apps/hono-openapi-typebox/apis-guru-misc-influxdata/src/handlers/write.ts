import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorSchema,
  LineProtocolErrorSchema,
  LineProtocolLengthErrorSchema,
  WritePrecisionSchema,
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
    responses: {
      '204': {
        description: 'Write data is correctly formatted and accepted for writing to the bucket.',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(LineProtocolErrorSchema)) },
        },
        description:
          'Line protocol poorly formed and no points were written.  Response can be used to determine the first malformed line in the body line-protocol. All data in body was rejected and not written.',
      },
      '401': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        description:
          'Token does not have sufficient permissions to write to this organization and bucket or the organization and bucket do not exist.',
      },
      '403': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        description: 'No token was sent and they are required.',
      },
      '413': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(LineProtocolLengthErrorSchema)),
          },
        },
        description:
          'Write has been rejected because the payload is too large. Error message returns max size supported. All data in body was rejected and not written.',
      },
      '429': {
        description:
          'Token is temporarily over quota. The Retry-After header describes when to try the write again.',
        headers: {
          'Retry-After': {
            description:
              'A non-negative decimal integer indicating the seconds to delay after the response is received.',
            schema: { format: 'int32', type: 'integer' },
          },
        },
      },
      '503': {
        description:
          'Server is temporarily unavailable to accept writes.  The Retry-After header describes when to try the write again.',
        headers: {
          'Retry-After': {
            description:
              'A non-negative decimal integer indicating the seconds to delay after the response is received.',
            schema: { format: 'int32', type: 'integer' },
          },
        },
      },
      default: {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        description: 'Internal server error',
      },
    },
    summary: 'Write time series data into InfluxDB',
    tags: ['Write'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        org: Type.String({
          description: 'All points within batch are written to this organization.',
        }),
        orgID: Type.Optional(Type.String()),
        bucket: Type.String({ description: 'All points within batch are written to this bucket.' }),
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
              'Specifies that the line protocol in the body is encoded with gzip or not encoded with identity.',
            default: 'identity',
          }),
        ),
        'content-type': Type.Optional(
          Type.Union(
            [
              Type.Literal('text/plain'),
              Type.Literal('text/plain; charset=utf-8'),
              Type.Literal('application/vnd.influx.arrow'),
            ],
            {
              description:
                'Text/plain specifies the text line protocol; charset is assumed to be utf-8.',
              default: 'text/plain; charset=utf-8',
            },
          ),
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
            description: 'The return format for errors.',
            default: 'application/json',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
