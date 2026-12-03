import { t, type UnwrapSchema } from 'elysia'

export const RootModel = {
  GetTheStatusOfTheAPIServiceResponse200: t.Object({ status: t.Optional(t.Boolean()) }),
} as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
