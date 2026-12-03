import { t, type UnwrapSchema } from 'elysia'

export const SamlModel = { testMetadataBody: t.String() } as const

export type SamlModel = { [k in keyof typeof SamlModel]: UnwrapSchema<(typeof SamlModel)[k]> }
