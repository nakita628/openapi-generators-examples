import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  listLocatesQuery: t.Object({
    page_token: t.Optional(
      t.String({ example: 'eyJpZCI6IjU1MGU4NDAwLWUyOWItNDFkNC1hNzE2LTQ0NjY1NTQ0MDAwMCJ9Cg' }),
    ),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 1000 })),
    status: t.Optional(
      t.UnionEnum(['active', 'expired', 'rejected'], {
        example: 'active',
        description: 'Locate status.',
        default: undefined,
      }),
    ),
    symbol: t.Optional(t.String()),
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
  }),
  createLocatesHeaders: t.Object({ 'idempotency-key': t.Optional(t.String({ maxLength: 128 })) }),
  getLocateParams: t.Object({ locate_id: t.String({ format: 'uuid' }) }),
  listLocateQuotesQuery: t.Object({ symbols: t.String() }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
