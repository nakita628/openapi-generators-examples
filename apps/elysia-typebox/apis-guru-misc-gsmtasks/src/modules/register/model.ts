import { t, type UnwrapSchema } from 'elysia'

export const RegisterModel = {
  register_createQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
} as const

export type RegisterModel = {
  [k in keyof typeof RegisterModel]: UnwrapSchema<(typeof RegisterModel)[k]>
}
