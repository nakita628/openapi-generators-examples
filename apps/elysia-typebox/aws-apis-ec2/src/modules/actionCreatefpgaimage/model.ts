import { t, type UnwrapSchema } from 'elysia'
import { StringSchema, TagSpecificationSchema } from '../../components/schemas'

export const ActionCreatefpgaimageModel = {
  GET_CreateFpgaImageQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    InputStorageLocation: t.ObjectString(
      {
        Bucket: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        Key: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
      },
      { description: 'Describes a storage location in Amazon S3.' },
    ),
    LogsStorageLocation: t.Optional(
      t.ObjectString(
        {
          Bucket: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          Key: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        },
        { description: 'Describes a storage location in Amazon S3.' },
      ),
    ),
    Description: t.Optional(t.String()),
    Name: t.Optional(t.String()),
    ClientToken: t.Optional(t.String()),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    Action: t.Literal('CreateFpgaImage'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateFpgaImageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateFpgaImageQuery: t.Object({
    Action: t.Literal('CreateFpgaImage'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateFpgaImageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatefpgaimageModel = {
  [k in keyof typeof ActionCreatefpgaimageModel]: UnwrapSchema<
    (typeof ActionCreatefpgaimageModel)[k]
  >
}
