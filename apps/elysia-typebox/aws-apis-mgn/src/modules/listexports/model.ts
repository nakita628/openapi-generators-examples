import { t, type UnwrapSchema } from 'elysia'
import { ListExportsRequestFiltersExportIDsSchema } from '../../components/schemas'

export const ListexportsModel = {
  ListExportsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListExportsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListExportsBody: t.Object({
    filters: t.Optional(
      t.Object(
        {
          exportIDs: t.Optional(
            t.Intersect([ListExportsRequestFiltersExportIDsSchema, t.Unknown()]),
          ),
        },
        { description: 'List exports request filters.' },
      ),
    ),
    maxResults: t.Optional(
      t.Integer({ minimum: 1, maximum: 1000, description: 'List export request max results.' }),
    ),
    nextToken: t.Optional(
      t.String({ minLength: 0, maxLength: 2048, description: 'List export request next token.' }),
    ),
  }),
} as const

export type ListexportsModel = {
  [k in keyof typeof ListexportsModel]: UnwrapSchema<(typeof ListexportsModel)[k]>
}
