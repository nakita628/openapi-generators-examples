import { t, type UnwrapSchema } from 'elysia'

export const DbModel = {
  queryDbQuery: t.Object({ query: t.String() }),
  queryDbResponse200: t.Object({}),
} as const

export type DbModel = { [k in keyof typeof DbModel]: UnwrapSchema<(typeof DbModel)[k]> }
