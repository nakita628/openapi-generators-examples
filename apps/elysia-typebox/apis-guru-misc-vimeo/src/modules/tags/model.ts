import { t, type UnwrapSchema } from 'elysia'

export const TagsModel = {
  get_tagParams: t.Object({ word: t.String({ example: 'awesome' }) }),
  get_videos_with_tagParams: t.Object({ word: t.String({ example: 'awesome' }) }),
  get_videos_with_tagQuery: t.Object({
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
    sort: t.Optional(t.UnionEnum(['created_time', 'duration', 'name'], { default: undefined })),
  }),
} as const

export type TagsModel = { [k in keyof typeof TagsModel]: UnwrapSchema<(typeof TagsModel)[k]> }
