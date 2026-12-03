import { t, type UnwrapSchema } from 'elysia'

export const LoginModel = {
  getLoginQuery: t.Object({
    name: t.String(),
    pass: t.String(),
    format: t.Optional(
      t.UnionEnum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'], { default: 'xml' }),
    ),
  }),
} as const

export type LoginModel = { [k in keyof typeof LoginModel]: UnwrapSchema<(typeof LoginModel)[k]> }
