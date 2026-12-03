import { t, type UnwrapSchema } from 'elysia'
import { GcsImportSchema, S3ImportSchema } from '../../components/schemas'

export const ImproperDiscriminatorPlacementModel = {
  oneOfWithImproperlyPlacedDiscriminatorBody: t.Object({
    connector_type: t.Optional(t.UnionEnum(['s3Import', 'gcsImport'], { default: undefined })),
    connector_properties: t.Optional(t.Union([GcsImportSchema, S3ImportSchema])),
  }),
} as const

export type ImproperDiscriminatorPlacementModel = {
  [k in keyof typeof ImproperDiscriminatorPlacementModel]: UnwrapSchema<
    (typeof ImproperDiscriminatorPlacementModel)[k]
  >
}
