import { t, type UnwrapSchema } from 'elysia'

export const HelloModel = {
  getHelloQuery: t.Object({ name: t.String() }),
  getHelloResponse200: t.String(),
} as const

export type HelloModel = { [k in keyof typeof HelloModel]: UnwrapSchema<(typeof HelloModel)[k]> }
