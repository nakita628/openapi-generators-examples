import { t, type UnwrapSchema } from 'elysia'
import { GenerateResponseSchema } from '../../components/schemas'

export const RootModel = { compat_generateResponse200: t.Array(GenerateResponseSchema) } as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
