import { t, type UnwrapSchema } from 'elysia'
import { StringSchema, TagSpecificationSchema } from '../../components/schemas'

export const ActionExportimageModel = {
  GET_ExportImageQuery: t.Object({
    ClientToken: t.Optional(t.String()),
    Description: t.Optional(t.String()),
    DiskImageFormat: t.UnionEnum(['VMDK', 'RAW', 'VHD'], { default: undefined }),
    DryRun: t.Optional(t.Boolean()),
    ImageId: t.String(),
    S3ExportLocation: t.ObjectString(
      {
        S3Bucket: t.Intersect([StringSchema, t.Unknown()]),
        S3Prefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
      },
      { description: 'Describes the destination for an export image task.' },
    ),
    RoleName: t.Optional(t.String()),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    Action: t.Literal('ExportImage'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ExportImageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ExportImageQuery: t.Object({
    Action: t.Literal('ExportImage'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ExportImageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionExportimageModel = {
  [k in keyof typeof ActionExportimageModel]: UnwrapSchema<(typeof ActionExportimageModel)[k]>
}
