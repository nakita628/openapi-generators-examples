import { t, type UnwrapSchema } from 'elysia'

export const GenaiModel = {
  genai_models_genai_models_getResponse200: t.Unknown(),
  genai_roles_genai_roles_getResponse200: t.Unknown(),
  genai_probe_genai_probe_postResponse200: t.Unknown(),
} as const

export type GenaiModel = { [k in keyof typeof GenaiModel]: UnwrapSchema<(typeof GenaiModel)[k]> }
