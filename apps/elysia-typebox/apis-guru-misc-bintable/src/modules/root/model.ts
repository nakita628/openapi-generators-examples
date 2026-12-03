import { t, type UnwrapSchema } from 'elysia'
import { ResponseItemSchema } from '../../components/schemas'

export const RootModel = {
  binLookupParams: t.Object({ bin: t.String() }),
  binLookupQuery: t.Object({ api_key: t.String() }),
  binLookupResponse200: t.Array(ResponseItemSchema),
} as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
