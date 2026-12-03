import { t, type UnwrapSchema } from 'elysia'

export const AttemptsModel = {
  getAttemptsQuery: t.Object({
    event_id: t.Optional(
      t.Union(
        [
          t.String({ maxLength: 255, description: 'Event ID' }),
          t.Array(t.String({ maxLength: 255, description: 'Event ID' })),
        ],
        { description: 'Event the attempt is associated with' },
      ),
    ),
    order_by: t.Optional(
      t.Union(
        [t.Literal('created_at'), t.Array(t.Literal('created_at'), { minItems: 2, maxItems: 2 })],
        { description: 'Sort key(s)' },
      ),
    ),
    dir: t.Optional(
      t.Union(
        [
          t.UnionEnum(['asc', 'desc'], { default: undefined }),
          t.Array(t.UnionEnum(['asc', 'desc'], { default: undefined }), {
            minItems: 2,
            maxItems: 2,
          }),
        ],
        { description: 'Sort direction(s)' },
      ),
    ),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 255, description: 'Result set size' })),
    next: t.Optional(
      t.String({
        maxLength: 255,
        description: 'The ID to provide in the query to get the next set of results',
      }),
    ),
    prev: t.Optional(
      t.String({
        maxLength: 255,
        description: 'The ID to provide in the query to get the previous set of results',
      }),
    ),
  }),
  getAttemptParams: t.Object({ id: t.String({ description: 'Attempt ID' }) }),
} as const

export type AttemptsModel = {
  [k in keyof typeof AttemptsModel]: UnwrapSchema<(typeof AttemptsModel)[k]>
}
