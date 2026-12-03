import { t, type UnwrapSchema } from 'elysia'

export const SystemModel = {
  PutSystemGCQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    idempotency_token: t.Optional(t.String()),
  }),
  PutSystemGCHeaders: t.Object({ 'x-nomad-token': t.Optional(t.String()) }),
  PutSystemReconcileSummariesQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    idempotency_token: t.Optional(t.String()),
  }),
  PutSystemReconcileSummariesHeaders: t.Object({ 'x-nomad-token': t.Optional(t.String()) }),
} as const

export type SystemModel = { [k in keyof typeof SystemModel]: UnwrapSchema<(typeof SystemModel)[k]> }
