import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazonathenaCreatenotebookModel = {
  CreateNotebookHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonAthena.CreateNotebook'),
  }),
} as const

export type XAmzTargetAmazonathenaCreatenotebookModel = {
  [k in keyof typeof XAmzTargetAmazonathenaCreatenotebookModel]: UnwrapSchema<
    (typeof XAmzTargetAmazonathenaCreatenotebookModel)[k]
  >
}
