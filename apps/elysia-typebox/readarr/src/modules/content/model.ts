import { t, type UnwrapSchema } from 'elysia'

export const ContentModel = {
  getContentByPathParams: t.Object({ path: t.String({ pattern: '^(?!/*api/).*' }) }),
} as const

export type ContentModel = {
  [k in keyof typeof ContentModel]: UnwrapSchema<(typeof ContentModel)[k]>
}
