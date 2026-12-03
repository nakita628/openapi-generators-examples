import { t, type UnwrapSchema } from 'elysia'

export const VarzModel = {
  getVarzQuery: t.Object({
    show: t.Optional(t.Literal('conn', { default: '' })),
    conn_limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    node_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
} as const

export type VarzModel = { [k in keyof typeof VarzModel]: UnwrapSchema<(typeof VarzModel)[k]> }
