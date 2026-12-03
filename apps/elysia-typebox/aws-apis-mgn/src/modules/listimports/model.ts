import { t, type UnwrapSchema } from 'elysia'
import { ImportIDsFilterSchema } from '../../components/schemas'

export const ListimportsModel = {
  ListImportsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListImportsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListImportsBody: t.Object({
    filters: t.Optional(
      t.Object(
        { importIDs: t.Optional(t.Intersect([ImportIDsFilterSchema, t.Unknown()])) },
        { description: 'List imports request filters.' },
      ),
    ),
    maxResults: t.Optional(
      t.Integer({ minimum: 1, maximum: 1000, description: 'List imports request max results.' }),
    ),
    nextToken: t.Optional(
      t.String({ minLength: 0, maxLength: 2048, description: 'List imports request next token.' }),
    ),
  }),
} as const

export type ListimportsModel = {
  [k in keyof typeof ListimportsModel]: UnwrapSchema<(typeof ListimportsModel)[k]>
}
