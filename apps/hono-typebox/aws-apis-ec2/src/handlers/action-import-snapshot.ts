import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  TagSpecificationSchema,
  StringSchema,
  DateTimeSchema,
  UserBucketSchema,
} from '../components'

export const actionImportSnapshotHandler = new Hono()
  .get(
    '/#Action=ImportSnapshot',
    tbValidator(
      'query',
      Type.Object({
        ClientData: Type.Optional(
          Type.Object(
            {
              Comment: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({ description: 'A user-defined comment about the disk upload.' }),
                ]),
              ),
              UploadEnd: Type.Optional(
                Type.Intersect([
                  DateTimeSchema,
                  Type.Any({ description: 'The time that the disk upload ends.' }),
                ]),
              ),
              UploadSize: Type.Optional(
                Type.Intersect([
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  Type.Any({ description: 'The size of the uploaded disk image, in GiB.' }),
                ]),
              ),
              UploadStart: Type.Optional(
                Type.Intersect([
                  DateTimeSchema,
                  Type.Any({ description: 'The time that the disk upload starts.' }),
                ]),
              ),
            },
            { description: 'Describes the client-specific data.' },
          ),
        ),
        ClientToken: Type.Optional(Type.String()),
        Description: Type.Optional(Type.String()),
        DiskContainer: Type.Optional(
          Type.Object(
            {
              Description: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({ description: 'The description of the disk image being imported.' }),
                ]),
              ),
              Format: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      '<p>The format of the disk image being imported.</p> <p>Valid values: <code>VHD</code> | <code>VMDK</code> | <code>RAW</code> </p>',
                  }),
                ]),
              ),
              Url: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'The URL to the Amazon S3-based disk image being imported. It can either be a https URL (https://..) or an Amazon S3 URL (s3://..).',
                  }),
                ]),
              ),
              UserBucket: Type.Optional(
                Type.Intersect([
                  UserBucketSchema,
                  Type.Any({ description: 'The Amazon S3 bucket for the disk image.' }),
                ]),
              ),
            },
            { description: 'The disk container object for the import snapshot request.' },
          ),
        ),
        DryRun: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        Encrypted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        KmsKeyId: Type.Optional(Type.String()),
        RoleName: Type.Optional(Type.String()),
        TagSpecification: Type.Optional(
          Type.Array(Type.Intersect([TagSpecificationSchema, Type.Any()])),
        ),
        Action: Type.Literal('ImportSnapshot'),
        Version: Type.Literal('2016-11-15'),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ImportSnapshot',
    tbValidator(
      'query',
      Type.Object({ Action: Type.Literal('ImportSnapshot'), Version: Type.Literal('2016-11-15') }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
