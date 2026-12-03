import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  createDKIMParams: t.Object({ EmailProvider: t.String({ default: 'help@valdie.co' }) }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
