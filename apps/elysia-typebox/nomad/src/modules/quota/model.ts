import { t, type UnwrapSchema } from 'elysia'

export const QuotaModel = {
  CreateQuotaSpecQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    idempotency_token: t.Optional(t.String()),
  }),
  CreateQuotaSpecHeaders: t.Object({ 'x-nomad-token': t.Optional(t.String()) }),
  GetQuotaSpecParams: t.Object({ specName: t.String() }),
  GetQuotaSpecQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    wait: t.Optional(t.String()),
    stale: t.Optional(t.String()),
    prefix: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    next_token: t.Optional(t.String()),
  }),
  GetQuotaSpecHeaders: t.Object({
    index: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'x-nomad-token': t.Optional(t.String()),
  }),
  PostQuotaSpecParams: t.Object({ specName: t.String() }),
  PostQuotaSpecQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    idempotency_token: t.Optional(t.String()),
  }),
  PostQuotaSpecHeaders: t.Object({ 'x-nomad-token': t.Optional(t.String()) }),
  DeleteQuotaSpecParams: t.Object({ specName: t.String() }),
  DeleteQuotaSpecQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    idempotency_token: t.Optional(t.String()),
  }),
  DeleteQuotaSpecHeaders: t.Object({ 'x-nomad-token': t.Optional(t.String()) }),
} as const

export type QuotaModel = { [k in keyof typeof QuotaModel]: UnwrapSchema<(typeof QuotaModel)[k]> }
