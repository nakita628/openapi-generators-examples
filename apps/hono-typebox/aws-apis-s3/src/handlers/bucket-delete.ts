import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const bucketDeleteHandler = new Hono().post(
  '/:Bucket#delete',
  tbValidator('param', Type.Object({ Bucket: Type.String() })),
  tbValidator('query', Type.Object({ delete: Type.Literal(true) })),
  tbValidator(
    'header',
    Type.Object({
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-mfa': Type.Optional(Type.String()),
      'x-amz-request-payer': Type.Optional(
        Type.Literal('requester', {
          description:
            'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
        }),
      ),
      'x-amz-bypass-governance-retention': Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
      'x-amz-expected-bucket-owner': Type.Optional(Type.String()),
      'x-amz-sdk-checksum-algorithm': Type.Optional(
        Type.Union([
          Type.Literal('CRC32'),
          Type.Literal('CRC32C'),
          Type.Literal('SHA1'),
          Type.Literal('SHA256'),
        ]),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
