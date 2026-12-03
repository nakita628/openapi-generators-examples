import { t, type UnwrapSchema } from 'elysia'

export const GlossaryModel = { downloadGlobalGlossaryResponse200: t.String() } as const

export type GlossaryModel = {
  [k in keyof typeof GlossaryModel]: UnwrapSchema<(typeof GlossaryModel)[k]>
}
