import { t, type UnwrapSchema } from 'elysia'

export const RootModel = {
  getQuery: t.Object({
    hypermedia: t.Optional(t.UnionEnum(['yes', 'no'], { default: 'yes' })),
    'content-type': t.Optional(
      t.UnionEnum(['application/json', 'text/html', 'text/xml', 'application/xml'], {
        default: 'application/json',
      }),
    ),
  }),
  getResponse200: t.Object({ status: t.Optional(t.Literal('OK')) }),
} as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
