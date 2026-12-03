import { t, type UnwrapSchema } from 'elysia'

export const ShuttleSubjectMappingImportsModel = {
  postShuttleSubjectMappingImportsV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
} as const

export type ShuttleSubjectMappingImportsModel = {
  [k in keyof typeof ShuttleSubjectMappingImportsModel]: UnwrapSchema<
    (typeof ShuttleSubjectMappingImportsModel)[k]
  >
}
