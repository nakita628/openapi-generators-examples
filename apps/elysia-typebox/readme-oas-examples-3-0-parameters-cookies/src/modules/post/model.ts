import { t, type UnwrapSchema } from 'elysia'

export const PostModel = {
  postPostCookie: t.Cookie({ foo: t.Optional(t.String()), bar: t.Optional(t.String()) }),
} as const

export type PostModel = { [k in keyof typeof PostModel]: UnwrapSchema<(typeof PostModel)[k]> }
