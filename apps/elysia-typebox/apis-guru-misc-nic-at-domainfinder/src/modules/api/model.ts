import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  getApiV1SuggestQuery: t.Object({ term: t.String() }),
  getApiV1SuggestResponse200: t.Object(
    { '': t.Optional(t.Array(t.String())) },
    { example: ['mynewdomain.at', 'newdomain.at'] },
  ),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
