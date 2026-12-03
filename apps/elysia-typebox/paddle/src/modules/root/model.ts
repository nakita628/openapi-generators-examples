import { t, type UnwrapSchema } from 'elysia'
import { MetaSchema, RootContextSchema } from '../../components/schemas'

export const RootModel = {
  getApiRootResponse200: t.Object({ data: RootContextSchema, meta: MetaSchema }),
} as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
