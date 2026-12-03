import { t, type UnwrapSchema } from 'elysia'

export const ContentClassificationLabelsModel = {
  getContentClassificationLabelsQuery: t.Object({ locale: t.Optional(t.String()) }),
} as const

export type ContentClassificationLabelsModel = {
  [k in keyof typeof ContentClassificationLabelsModel]: UnwrapSchema<
    (typeof ContentClassificationLabelsModel)[k]
  >
}
