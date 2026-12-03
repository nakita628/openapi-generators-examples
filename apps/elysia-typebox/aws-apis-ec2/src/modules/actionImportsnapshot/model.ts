import { t, type UnwrapSchema } from 'elysia'
import {
  DateTimeSchema,
  DoubleSchema,
  StringSchema,
  TagSpecificationSchema,
  UserBucketSchema,
} from '../../components/schemas'

export const ActionImportsnapshotModel = {
  GET_ImportSnapshotQuery: t.Object({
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
    DiskContainer: t.Optional(
      t.ObjectString(
        {
          Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          Format: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          Url: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          UserBucket: t.Optional(t.Intersect([UserBucketSchema, t.Unknown()])),
        },
        { description: 'The disk container object for the import snapshot request.' },
      ),
    ),
    DryRun: t.Optional(t.Boolean()),
    Encrypted: t.Optional(t.Boolean()),
    KmsKeyId: t.Optional(t.String()),
    RoleName: t.Optional(t.String()),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    Action: t.Literal('ImportSnapshot'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ImportSnapshotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ImportSnapshotQuery: t.Object({
    Action: t.Literal('ImportSnapshot'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ImportSnapshotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionImportsnapshotModel = {
  [k in keyof typeof ActionImportsnapshotModel]: UnwrapSchema<(typeof ActionImportsnapshotModel)[k]>
}
