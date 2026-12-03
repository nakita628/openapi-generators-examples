import { t, type UnwrapSchema } from 'elysia'

export const ShuttlePathMappingImportsModel = {
  postShuttlePathMappingImportsV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
} as const

export type ShuttlePathMappingImportsModel = {
  [k in keyof typeof ShuttlePathMappingImportsModel]: UnwrapSchema<
    (typeof ShuttlePathMappingImportsModel)[k]
  >
}
