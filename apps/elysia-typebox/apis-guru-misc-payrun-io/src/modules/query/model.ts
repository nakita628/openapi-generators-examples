import { t, type UnwrapSchema } from 'elysia'

export const QueryModel = {
  GetQueryResponseHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetQueryResponseResponse200: t.File(),
} as const

export type QueryModel = { [k in keyof typeof QueryModel]: UnwrapSchema<(typeof QueryModel)[k]> }
