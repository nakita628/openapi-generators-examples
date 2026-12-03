import { t, type UnwrapSchema } from 'elysia'

export const OutlineModel = {
  story_id_outline_getParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  story_id_outline_getResponse200: t.String(),
  story_id_outline_postParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  story_id_outline_postBody: t.String(),
} as const

export type OutlineModel = {
  [k in keyof typeof OutlineModel]: UnwrapSchema<(typeof OutlineModel)[k]>
}
