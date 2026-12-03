import { t, type UnwrapSchema } from 'elysia'
import {
  ApplicationIDsFilterSchema,
  BooleanSchema,
  WaveIDsFilterSchema,
} from '../../components/schemas'

export const ListapplicationsModel = {
  ListApplicationsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListApplicationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListApplicationsBody: t.Object({
    filters: t.Optional(
      t.Object(
        {
          applicationIDs: t.Optional(t.Intersect([ApplicationIDsFilterSchema, t.Unknown()])),
          isArchived: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          waveIDs: t.Optional(t.Intersect([WaveIDsFilterSchema, t.Unknown()])),
        },
        { description: 'Applications list filters.' },
      ),
    ),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        description: 'Maximum results to return when listing applications.',
      }),
    ),
    nextToken: t.Optional(
      t.String({ minLength: 0, maxLength: 2048, description: 'Request next token.' }),
    ),
  }),
} as const

export type ListapplicationsModel = {
  [k in keyof typeof ListapplicationsModel]: UnwrapSchema<(typeof ListapplicationsModel)[k]>
}
