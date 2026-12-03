import { t, type UnwrapSchema } from 'elysia'
import { ExtendedTagSchema, TagSchema, TagListSchema } from '../../components/schemas'

export const TagsModel = {
  getTagsResponse200: t.Object({ Tag: t.Optional(TagListSchema) }),
  getTagByIdParams: t.Object({
    tagId: t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
  }),
  deleteTagParams: t.Object({
    tagId: t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
  }),
  deleteTagResponse200: t.Object({
    name: t.Optional(t.String({ example: 'Tag deleted.' })),
    message: t.Optional(t.String({ example: 'Tag deleted.' })),
    url: t.Optional(t.String({ example: 'https://misppriv.circl.lu/tags/delete/1' })),
  }),
  editTagParams: t.Object({
    tagId: t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
  }),
  editTagResponse200: t.Object({ Tag: t.Optional(TagSchema) }),
  searchTagParams: t.Object({ tagSearchTerm: t.String({ example: '%tlp%' }) }),
  searchTagResponse200: t.Array(ExtendedTagSchema),
} as const

export type TagsModel = { [k in keyof typeof TagsModel]: UnwrapSchema<(typeof TagsModel)[k]> }
