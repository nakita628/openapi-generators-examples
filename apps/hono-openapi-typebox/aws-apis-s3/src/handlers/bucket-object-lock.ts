import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  GetObjectLockConfigurationOutputSchema,
  PutObjectLockConfigurationOutputSchema,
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

export const bucketObjectLockHandler = new Hono()
  .get(
    '/:Bucket#object-lock',
    describeRoute({
      operationId: 'GetObjectLockConfiguration',
      description:
        '<p>Gets the Object Lock configuration for a bucket. The rule specified in the Object Lock configuration will be applied by default to every new object placed in the specified bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/object-lock.html">Locking Objects</a>.</p> <p>The following action is related to <code>GetObjectLockConfiguration</code>:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_GetObjectAttributes.html">GetObjectAttributes</a> </p> </li> </ul>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(GetObjectLockConfigurationOutputSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ Bucket: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ 'object-lock': Type.Literal(true) }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-expected-bucket-owner': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket#object-lock',
    describeRoute({
      operationId: 'PutObjectLockConfiguration',
      description:
        '<p>Places an Object Lock configuration on the specified bucket. The rule specified in the Object Lock configuration will be applied by default to every new object placed in the specified bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/object-lock.html">Locking Objects</a>. </p> <note> <ul> <li> <p>The <code>DefaultRetention</code> settings require both a mode and a period.</p> </li> <li> <p>The <code>DefaultRetention</code> period can be either <code>Days</code> or <code>Years</code> but you must select one. You cannot specify <code>Days</code> and <code>Years</code> at the same time.</p> </li> <li> <p>You can only enable Object Lock for new buckets. If you want to turn on Object Lock for an existing bucket, contact Amazon Web Services Support.</p> </li> </ul> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(PutObjectLockConfigurationOutputSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ Bucket: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ 'object-lock': Type.Literal(true) }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-request-payer': Type.Optional(
            Type.Literal('requester', {
              description:
                'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
            }),
          ),
          'x-amz-bucket-object-lock-token': Type.Optional(Type.String()),
          'content-md5': Type.Optional(Type.String()),
          'x-amz-sdk-checksum-algorithm': Type.Optional(
            Type.Union([
              Type.Literal('CRC32'),
              Type.Literal('CRC32C'),
              Type.Literal('SHA1'),
              Type.Literal('SHA256'),
            ]),
          ),
          'x-amz-expected-bucket-owner': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
