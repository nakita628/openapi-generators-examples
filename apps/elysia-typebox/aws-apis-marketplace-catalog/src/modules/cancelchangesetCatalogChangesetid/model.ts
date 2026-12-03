import { t, type UnwrapSchema } from 'elysia'

export const CancelchangesetCatalogChangesetidModel = {
  CancelChangeSetQuery: t.Object({
    catalog: t.String({ pattern: '^[a-zA-Z]+$', minLength: 1, maxLength: 64 }),
    changeSetId: t.String({ pattern: '^[\\w\\-]+$', minLength: 1, maxLength: 255 }),
  }),
  CancelChangeSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type CancelchangesetCatalogChangesetidModel = {
  [k in keyof typeof CancelchangesetCatalogChangesetidModel]: UnwrapSchema<
    (typeof CancelchangesetCatalogChangesetidModel)[k]
  >
}
