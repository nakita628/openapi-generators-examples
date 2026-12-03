import { t, type UnwrapSchema } from 'elysia'

export const ConnzModel = {
  getConnzQuery: t.Object({
    sort: t.Optional(
      t.UnionEnum(['in_msgs', 'out_msgs', 'in_bytes', 'out_bytes'], { default: 'in_msgs' }),
    ),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    uid: t.Optional(t.String()),
    node_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
} as const

export type ConnzModel = { [k in keyof typeof ConnzModel]: UnwrapSchema<(typeof ConnzModel)[k]> }
