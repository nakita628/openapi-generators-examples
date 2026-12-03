import { t, type UnwrapSchema } from 'elysia'
import {
  ContainerFormatSchema,
  DiskImageFormatSchema,
  StringSchema,
  TagSpecificationSchema,
} from '../../components/schemas'

export const ActionCreateinstanceexporttaskModel = {
  GET_CreateInstanceExportTaskQuery: t.Object({
    Description: t.Optional(t.String()),
    ExportToS3: t.ObjectString(
      {
        ContainerFormat: t.Optional(t.Intersect([ContainerFormatSchema, t.Unknown()])),
        DiskImageFormat: t.Optional(t.Intersect([DiskImageFormatSchema, t.Unknown()])),
        S3Bucket: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        S3Prefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
      },
      { description: 'Describes an export instance task.' },
    ),
    InstanceId: t.String(),
    TargetEnvironment: t.UnionEnum(['citrix', 'vmware', 'microsoft'], { default: undefined }),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    Action: t.Literal('CreateInstanceExportTask'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateInstanceExportTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateInstanceExportTaskQuery: t.Object({
    Action: t.Literal('CreateInstanceExportTask'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateInstanceExportTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateinstanceexporttaskModel = {
  [k in keyof typeof ActionCreateinstanceexporttaskModel]: UnwrapSchema<
    (typeof ActionCreateinstanceexporttaskModel)[k]
  >
}
