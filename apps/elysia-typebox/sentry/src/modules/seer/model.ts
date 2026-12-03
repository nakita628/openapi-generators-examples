import { t, type UnwrapSchema } from 'elysia'

export const SeerModel = {
  listSeerModelsResponse200: t.Object(
    { models: t.Array(t.String(), { description: 'Names of the LLM models Seer uses' }) },
    { description: 'Response containing list of actively used LLM model names from Seer.' },
  ),
} as const

export type SeerModel = { [k in keyof typeof SeerModel]: UnwrapSchema<(typeof SeerModel)[k]> }
