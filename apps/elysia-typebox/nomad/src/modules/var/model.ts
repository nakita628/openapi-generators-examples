import { t, type UnwrapSchema } from 'elysia'

export const VarModel = {
  GetVariableQueryParams: t.Object({ path: t.String() }),
  GetVariableQueryQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    wait: t.Optional(t.String()),
    stale: t.Optional(t.String()),
    prefix: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    next_token: t.Optional(t.String()),
  }),
  GetVariableQueryHeaders: t.Object({
    index: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'x-nomad-token': t.Optional(t.String()),
  }),
  PutVariableParams: t.Object({ path: t.String() }),
  PutVariableQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    idempotency_token: t.Optional(t.String()),
    cas: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  PutVariableHeaders: t.Object({ 'x-nomad-token': t.Optional(t.String()) }),
  PostVariableParams: t.Object({ path: t.String() }),
  PostVariableQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    idempotency_token: t.Optional(t.String()),
    cas: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  PostVariableHeaders: t.Object({ 'x-nomad-token': t.Optional(t.String()) }),
  DeleteVariableParams: t.Object({ path: t.String() }),
  DeleteVariableQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    idempotency_token: t.Optional(t.String()),
    cas: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  DeleteVariableHeaders: t.Object({ 'x-nomad-token': t.Optional(t.String()) }),
} as const

export type VarModel = { [k in keyof typeof VarModel]: UnwrapSchema<(typeof VarModel)[k]> }
