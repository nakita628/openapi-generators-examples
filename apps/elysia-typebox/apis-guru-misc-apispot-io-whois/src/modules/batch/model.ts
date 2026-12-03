import { t, type UnwrapSchema } from 'elysia'

export const BatchModel = {
  createBatchBody: t.Object({
    domains: t.Array(t.String(), { example: ['foo.com', 'foo.net', 'foo.io'] }),
    operation: t.UnionEnum(['whois', 'check'], { default: undefined }),
    options: t.Optional(
      t.Object({
        format: t.Optional(t.UnionEnum(['raw', 'formatted', 'json'], { default: undefined })),
      }),
    ),
  }),
  getBatchParams: t.Object({ id: t.String() }),
  deleteBatchParams: t.Object({ id: t.String() }),
} as const

export type BatchModel = { [k in keyof typeof BatchModel]: UnwrapSchema<(typeof BatchModel)[k]> }
