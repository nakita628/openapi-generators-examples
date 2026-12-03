import { t, type UnwrapSchema } from 'elysia'

export const RelatedTagsModel = {
  getRelated_tagsByTagParams: t.Object({ tag: t.String({ example: 'blockchain' }) }),
  getRelated_tagsByTagResponse200: t.Object({
    given_tag: t.Optional(t.String({ example: 'blockchain' })),
    related_tags: t.Optional(t.Array(t.String({ example: 'cryptocurrency' }))),
  }),
} as const

export type RelatedTagsModel = {
  [k in keyof typeof RelatedTagsModel]: UnwrapSchema<(typeof RelatedTagsModel)[k]>
}
