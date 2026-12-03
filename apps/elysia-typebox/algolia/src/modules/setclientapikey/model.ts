import { t, type UnwrapSchema } from 'elysia'

export const SetclientapikeyModel = {
  setClientApiKeyQuery: t.Object({ apiKey: t.String() }),
} as const

export type SetclientapikeyModel = {
  [k in keyof typeof SetclientapikeyModel]: UnwrapSchema<(typeof SetclientapikeyModel)[k]>
}
