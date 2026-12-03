import { t, type UnwrapSchema } from 'elysia'
import { TagResponseSchema } from '../../components/schemas'

export const TagsModel = { getTagsResponse200: t.Array(TagResponseSchema) } as const

export type TagsModel = { [k in keyof typeof TagsModel]: UnwrapSchema<(typeof TagsModel)[k]> }
