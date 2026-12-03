import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  createBlobParams: t.Object({ digest: t.String() }),
  createBlobBody: t.Uint8Array(),
  headBlobParams: t.Object({ digest: t.String() }),
  usageQuery: t.Object({
    range: t.Optional(t.UnionEnum(['24h', '7d', '30d'], { default: '7d' })),
    scope: t.Optional(t.UnionEnum(['self', 'team'], { default: 'self' })),
    group_by: t.Optional(t.Literal('model')),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
