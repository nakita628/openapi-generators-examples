import { t, type UnwrapSchema } from 'elysia'

export const RootModel = {
  getQuery: t.Object({
    package: t.Optional(t.String()),
    ip: t.String(),
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: undefined })),
    key: t.String(),
  }),
} as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
