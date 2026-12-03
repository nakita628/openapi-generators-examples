import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const writeGetObjectResponseXAmzRequestRouteXAmzRequestTokenHandler = new Hono().post(
  '/WriteGetObjectResponse#x-amz-request-route&x-amz-request-token',
  describeRoute({
    operationId: 'WriteGetObjectResponse',
    description:
      '<p>Passes transformed objects to a <code>GetObject</code> operation when using Object Lambda access points. For information about Object Lambda access points, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/transforming-objects.html">Transforming objects with Object Lambda access points</a> in the <i>Amazon S3 User Guide</i>.</p> <p>This operation supports metadata that can be returned by <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_GetObject.html">GetObject</a>, in addition to <code>RequestRoute</code>, <code>RequestToken</code>, <code>StatusCode</code>, <code>ErrorCode</code>, and <code>ErrorMessage</code>. The <code>GetObject</code> response metadata is supported so that the <code>WriteGetObjectResponse</code> caller, typically an Lambda function, can provide the same metadata when it internally invokes <code>GetObject</code>. When <code>WriteGetObjectResponse</code> is called by a customer-owned Lambda function, the metadata returned to the end user <code>GetObject</code> call might differ from what Amazon S3 would normally return.</p> <p>You can include any number of metadata headers. When including a metadata header, it should be prefaced with <code>x-amz-meta</code>. For example, <code>x-amz-meta-my-custom-header: MyCustomValue</code>. The primary use case for this is to forward <code>GetObject</code> metadata.</p> <p>Amazon Web Services provides some prebuilt Lambda functions that you can use with S3 Object Lambda to detect and redact personally identifiable information (PII) and decompress S3 objects. These Lambda functions are available in the Amazon Web Services Serverless Application Repository, and can be selected through the Amazon Web Services Management Console when you create your Object Lambda access point.</p> <p>Example 1: PII Access Control - This Lambda function uses Amazon Comprehend, a natural language processing (NLP) service using machine learning to find insights and relationships in text. It automatically detects personally identifiable information (PII) such as names, addresses, dates, credit card numbers, and social security numbers from documents in your Amazon S3 bucket. </p> <p>Example 2: PII Redaction - This Lambda function uses Amazon Comprehend, a natural language processing (NLP) service using machine learning to find insights and relationships in text. It automatically redacts personally identifiable information (PII) such as names, addresses, dates, credit card numbers, and social security numbers from documents in your Amazon S3 bucket. </p> <p>Example 3: Decompression - The Lambda function S3ObjectLambdaDecompression, is equipped to decompress objects stored in S3 in one of six compressed file formats including bzip2, gzip, snappy, zlib, zstandard and ZIP. </p> <p>For information on how to view and use these functions, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/olap-examples.html">Using Amazon Web Services built Lambda functions</a> in the <i>Amazon S3 User Guide</i>.</p>',
    responses: { '200': { description: 'Success' } },
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-request-route': Type.String(),
        'x-amz-request-token': Type.String(),
        'x-amz-fwd-status': Type.Optional(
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
        'x-amz-fwd-error-code': Type.Optional(Type.String()),
        'x-amz-fwd-error-message': Type.Optional(Type.String()),
        'x-amz-fwd-header-accept-ranges': Type.Optional(Type.String()),
        'x-amz-fwd-header-cache-control': Type.Optional(Type.String()),
        'x-amz-fwd-header-content-disposition': Type.Optional(Type.String()),
        'x-amz-fwd-header-content-encoding': Type.Optional(Type.String()),
        'x-amz-fwd-header-content-language': Type.Optional(Type.String()),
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
        'x-amz-fwd-header-content-range': Type.Optional(Type.String()),
        'x-amz-fwd-header-content-type': Type.Optional(Type.String()),
        'x-amz-fwd-header-x-amz-checksum-crc32': Type.Optional(Type.String()),
        'x-amz-fwd-header-x-amz-checksum-crc32c': Type.Optional(Type.String()),
        'x-amz-fwd-header-x-amz-checksum-sha1': Type.Optional(Type.String()),
        'x-amz-fwd-header-x-amz-checksum-sha256': Type.Optional(Type.String()),
        'x-amz-fwd-header-x-amz-delete-marker': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'x-amz-fwd-header-etag': Type.Optional(Type.String()),
        'x-amz-fwd-header-expires': Type.Optional(Type.String({ format: 'date-time' })),
        'x-amz-fwd-header-x-amz-expiration': Type.Optional(Type.String()),
        'x-amz-fwd-header-last-modified': Type.Optional(Type.String({ format: 'date-time' })),
        'x-amz-fwd-header-x-amz-missing-meta': Type.Optional(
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
        'x-amz-fwd-header-x-amz-object-lock-mode': Type.Optional(
          Type.Union([Type.Literal('GOVERNANCE'), Type.Literal('COMPLIANCE')]),
        ),
        'x-amz-fwd-header-x-amz-object-lock-legal-hold': Type.Optional(
          Type.Union([Type.Literal('ON'), Type.Literal('OFF')]),
        ),
        'x-amz-fwd-header-x-amz-object-lock-retain-until-date': Type.Optional(
          Type.String({ format: 'date-time' }),
        ),
        'x-amz-fwd-header-x-amz-mp-parts-count': Type.Optional(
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
        'x-amz-fwd-header-x-amz-replication-status': Type.Optional(
          Type.Union([
            Type.Literal('COMPLETE'),
            Type.Literal('PENDING'),
            Type.Literal('FAILED'),
            Type.Literal('REPLICA'),
          ]),
        ),
        'x-amz-fwd-header-x-amz-request-charged': Type.Optional(
          Type.Literal('requester', {
            description:
              'If present, indicates that the requester was successfully charged for the request.',
          }),
        ),
        'x-amz-fwd-header-x-amz-restore': Type.Optional(Type.String()),
        'x-amz-fwd-header-x-amz-server-side-encryption': Type.Optional(
          Type.Union([
            Type.Literal('AES256'),
            Type.Literal('aws:kms'),
            Type.Literal('aws:kms:dsse'),
          ]),
        ),
        'x-amz-fwd-header-x-amz-server-side-encryption-customer-algorithm': Type.Optional(
          Type.String(),
        ),
        'x-amz-fwd-header-x-amz-server-side-encryption-aws-kms-key-id': Type.Optional(
          Type.String(),
        ),
        'x-amz-fwd-header-x-amz-server-side-encryption-customer-key-md5': Type.Optional(
          Type.String(),
        ),
        'x-amz-fwd-header-x-amz-storage-class': Type.Optional(
          Type.Union([
            Type.Literal('STANDARD'),
            Type.Literal('REDUCED_REDUNDANCY'),
            Type.Literal('STANDARD_IA'),
            Type.Literal('ONEZONE_IA'),
            Type.Literal('INTELLIGENT_TIERING'),
            Type.Literal('GLACIER'),
            Type.Literal('DEEP_ARCHIVE'),
            Type.Literal('OUTPOSTS'),
            Type.Literal('GLACIER_IR'),
            Type.Literal('SNOW'),
          ]),
        ),
        'x-amz-fwd-header-x-amz-tagging-count': Type.Optional(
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
        'x-amz-fwd-header-x-amz-version-id': Type.Optional(Type.String()),
        'x-amz-fwd-header-x-amz-server-side-encryption-bucket-key-enabled': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
