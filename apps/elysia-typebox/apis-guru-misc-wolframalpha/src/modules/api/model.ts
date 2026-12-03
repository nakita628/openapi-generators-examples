import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  getWolframCloudResultsQuery: t.Object({ input: t.String() }),
  getWolframAlphaResultsQuery: t.Object({ input: t.String() }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
