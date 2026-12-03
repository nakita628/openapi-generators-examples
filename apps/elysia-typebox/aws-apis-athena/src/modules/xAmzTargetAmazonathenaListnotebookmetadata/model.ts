import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazonathenaListnotebookmetadataModel = {
  ListNotebookMetadataHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonAthena.ListNotebookMetadata'),
  }),
} as const

export type XAmzTargetAmazonathenaListnotebookmetadataModel = {
  [k in keyof typeof XAmzTargetAmazonathenaListnotebookmetadataModel]: UnwrapSchema<
    (typeof XAmzTargetAmazonathenaListnotebookmetadataModel)[k]
  >
}
