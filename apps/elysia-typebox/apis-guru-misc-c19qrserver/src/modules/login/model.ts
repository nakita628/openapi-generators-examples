import { t, type UnwrapSchema } from 'elysia'

export const LoginModel = {
  postLoginBody: t.Object(
    {
      email: t.Optional(t.String({ example: 'aijaz@example.org' })),
      password: t.Optional(t.String({ example: 'hunter2' })),
      source: t.Optional(t.UnionEnum(['iOS', 'android', 'web'], { default: undefined })),
    },
    { title: 'Sample' },
  ),
} as const

export type LoginModel = { [k in keyof typeof LoginModel]: UnwrapSchema<(typeof LoginModel)[k]> }
