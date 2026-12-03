import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  getServerVersionResponse200: t.Object({ version: t.String() }, { additionalProperties: false }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
