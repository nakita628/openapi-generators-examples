import { t, type UnwrapSchema } from 'elysia'

export const BatchesModel = {
  listBatchesQuery: t.Object({
    cursor: t.Optional(t.String({ description: 'Pagination cursor from a previous response' })),
    limit: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Maximum number of batches to return per page. Defaults to 100 when omitted; there is no upper bound.',
        default: 100,
      }),
    ),
    status: t.Optional(
      t.Literal('completed', {
        description:
          'Return only completed batches, ordered by expiry. Send it on every page request when paginating.',
      }),
    ),
  }),
  listBatchesHeaders: t.Object({
    'exa-beta': t.Literal('batches-2026-06-06', {
      description: 'Required beta token for the Batch API.',
    }),
  }),
  createBatchHeaders: t.Object({
    'exa-beta': t.Literal('batches-2026-06-06', {
      description: 'Required beta token for the Batch API.',
    }),
  }),
  getBatchParams: t.Object({ id: t.String({ minLength: 1, description: 'Batch ID.' }) }),
  getBatchHeaders: t.Object({
    'exa-beta': t.Literal('batches-2026-06-06', {
      description: 'Required beta token for the Batch API.',
    }),
  }),
  deleteBatchParams: t.Object({ id: t.String({ minLength: 1, description: 'Batch ID.' }) }),
  deleteBatchHeaders: t.Object({
    'exa-beta': t.Literal('batches-2026-06-06', {
      description: 'Required beta token for the Batch API.',
    }),
  }),
  cancelBatchParams: t.Object({ id: t.String({ minLength: 1, description: 'Batch ID.' }) }),
  cancelBatchHeaders: t.Object({
    'exa-beta': t.Literal('batches-2026-06-06', {
      description: 'Required beta token for the Batch API.',
    }),
  }),
} as const

export type BatchesModel = {
  [k in keyof typeof BatchesModel]: UnwrapSchema<(typeof BatchesModel)[k]>
}
