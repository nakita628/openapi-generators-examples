import { t, type UnwrapSchema } from 'elysia'
import {
  DateTimeSchema,
  DoubleSchema,
  ImageDiskContainerSchema,
  ImportImageLicenseConfigurationRequestSchema,
  StringSchema,
  TagSpecificationSchema,
} from '../../components/schemas'

export const ActionImportimageModel = {
  GET_ImportImageQuery: t.Object({
    Architecture: t.Optional(t.String()),
    ClientData: t.Optional(
      t.ObjectString(
        {
          Comment: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          UploadEnd: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
          UploadSize: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
          UploadStart: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
        },
        { description: 'Describes the client-specific data.' },
      ),
    ),
    ClientToken: t.Optional(t.String()),
    Description: t.Optional(t.String()),
    DiskContainer: t.Optional(t.Array(t.Intersect([ImageDiskContainerSchema, t.Unknown()]))),
    DryRun: t.Optional(t.Boolean()),
    Encrypted: t.Optional(t.Boolean()),
    Hypervisor: t.Optional(t.String()),
    KmsKeyId: t.Optional(t.String()),
    LicenseType: t.Optional(t.String()),
    Platform: t.Optional(t.String()),
    RoleName: t.Optional(t.String()),
    LicenseSpecifications: t.Optional(
      t.Array(t.Intersect([ImportImageLicenseConfigurationRequestSchema, t.Unknown()])),
    ),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    UsageOperation: t.Optional(t.String()),
    BootMode: t.Optional(
      t.UnionEnum(['legacy-bios', 'uefi', 'uefi-preferred'], { default: undefined }),
    ),
    Action: t.Literal('ImportImage'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ImportImageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ImportImageQuery: t.Object({
    Action: t.Literal('ImportImage'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ImportImageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionImportimageModel = {
  [k in keyof typeof ActionImportimageModel]: UnwrapSchema<(typeof ActionImportimageModel)[k]>
}
