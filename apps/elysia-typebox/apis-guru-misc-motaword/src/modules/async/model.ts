import { t, type UnwrapSchema } from 'elysia'

export const AsyncModel = {
  downloadAsyncQuery: t.Object({ async_request_key: t.String() }),
} as const

export type AsyncModel = { [k in keyof typeof AsyncModel]: UnwrapSchema<(typeof AsyncModel)[k]> }
