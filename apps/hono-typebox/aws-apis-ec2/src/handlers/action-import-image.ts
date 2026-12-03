import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  TagSpecificationSchema,
  StringSchema,
  DateTimeSchema,
  ImageDiskContainerSchema,
  ImportImageLicenseConfigurationRequestSchema,
} from '../components'

export const actionImportImageHandler = new Hono()
  .get(
    '/#Action=ImportImage',
    tbValidator(
      'query',
      Type.Object({
        Architecture: Type.Optional(Type.String()),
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
          Type.Array(Type.Intersect([ImageDiskContainerSchema, Type.Any()])),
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
        Hypervisor: Type.Optional(Type.String()),
        KmsKeyId: Type.Optional(Type.String()),
        LicenseType: Type.Optional(Type.String()),
        Platform: Type.Optional(Type.String()),
        RoleName: Type.Optional(Type.String()),
        LicenseSpecifications: Type.Optional(
          Type.Array(Type.Intersect([ImportImageLicenseConfigurationRequestSchema, Type.Any()])),
        ),
        TagSpecification: Type.Optional(
          Type.Array(Type.Intersect([TagSpecificationSchema, Type.Any()])),
        ),
        UsageOperation: Type.Optional(Type.String()),
        BootMode: Type.Optional(
          Type.Union([
            Type.Literal('legacy-bios'),
            Type.Literal('uefi'),
            Type.Literal('uefi-preferred'),
          ]),
        ),
        Action: Type.Literal('ImportImage'),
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
    '/#Action=ImportImage',
    tbValidator(
      'query',
      Type.Object({ Action: Type.Literal('ImportImage'), Version: Type.Literal('2016-11-15') }),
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
