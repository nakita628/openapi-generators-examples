import { t, type UnwrapSchema } from 'elysia'
import { BooleanSchema, WaveIDsFilterSchema } from '../../components/schemas'

export const ListwavesModel = {
  ListWavesQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListWavesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListWavesBody: t.Object({
    filters: t.Optional(
      t.Object(
        {
          isArchived: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          waveIDs: t.Optional(t.Intersect([WaveIDsFilterSchema, t.Unknown()])),
        },
        { description: 'Waves list filters.' },
      ),
    ),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        description: 'Maximum results to return when listing waves.',
      }),
    ),
    nextToken: t.Optional(
      t.String({ minLength: 0, maxLength: 2048, description: 'Request next token.' }),
    ),
  }),
} as const

export type ListwavesModel = {
  [k in keyof typeof ListwavesModel]: UnwrapSchema<(typeof ListwavesModel)[k]>
}
