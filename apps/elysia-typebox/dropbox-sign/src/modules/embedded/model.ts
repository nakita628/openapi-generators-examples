import { t, type UnwrapSchema } from 'elysia'

export const EmbeddedModel = {
  embeddedEditUrlParams: t.Object({ template_id: t.String() }),
  embeddedSignUrlParams: t.Object({ signature_id: t.String() }),
} as const

export type EmbeddedModel = {
  [k in keyof typeof EmbeddedModel]: UnwrapSchema<(typeof EmbeddedModel)[k]>
}
