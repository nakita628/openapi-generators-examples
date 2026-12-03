import { t, type UnwrapSchema } from 'elysia'
import { SearchQuantumTasksFilterSchema } from '../../components/schemas'

export const QuantumTasksModel = {
  SearchQuantumTasksQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  SearchQuantumTasksHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SearchQuantumTasksBody: t.Object({
    filters: t.Array(SearchQuantumTasksFilterSchema, {
      minItems: 0,
      maxItems: 10,
      description: 'Array of <code>SearchQuantumTasksFilter</code> objects.',
    }),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'Maximum number of results to return in the response.',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        description:
          'A token used for pagination of results returned in the response. Use the token returned from the previous request continue results where the previous request ended.',
      }),
    ),
  }),
} as const

export type QuantumTasksModel = {
  [k in keyof typeof QuantumTasksModel]: UnwrapSchema<(typeof QuantumTasksModel)[k]>
}
