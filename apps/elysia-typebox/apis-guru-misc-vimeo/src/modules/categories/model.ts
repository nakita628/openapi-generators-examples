import { t, type UnwrapSchema } from 'elysia'

export const CategoriesModel = {
  get_categoriesQuery: t.Object({
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
    sort: t.Optional(t.UnionEnum(['last_video_featured_time', 'name'], { default: undefined })),
  }),
  get_categoryParams: t.Object({ category: t.String({ example: 'animation' }) }),
  get_category_channelsParams: t.Object({ category: t.String({ example: 'animation' }) }),
  get_category_channelsQuery: t.Object({
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
    query: t.Optional(t.String({ example: 'Stop motion' })),
    sort: t.Optional(
      t.UnionEnum(['alphabetical', 'date', 'followers', 'videos'], { default: undefined }),
    ),
  }),
  get_category_groupsParams: t.Object({ category: t.String({ example: 'animation' }) }),
  get_category_groupsQuery: t.Object({
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
    query: t.Optional(t.String({ example: 'Stop motion' })),
    sort: t.Optional(
      t.UnionEnum(['alphabetical', 'date', 'members', 'videos'], { default: undefined }),
    ),
  }),
  get_category_videosParams: t.Object({ category: t.String({ example: 'animation' }) }),
  get_category_videosQuery: t.Object({
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    filter: t.Optional(t.UnionEnum(['conditional_featured', 'embeddable'], { default: undefined })),
    filter_embeddable: t.Optional(t.Boolean({ example: 'true' })),
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
    query: t.Optional(t.String({ example: 'Stop motion' })),
    sort: t.Optional(
      t.UnionEnum(
        ['alphabetical', 'comments', 'date', 'duration', 'featured', 'likes', 'plays', 'relevant'],
        { default: undefined },
      ),
    ),
  }),
  check_category_for_videoParams: t.Object({
    category: t.String({ example: 'animation' }),
    video_id: t.Number({ example: 273576296 }),
  }),
} as const

export type CategoriesModel = {
  [k in keyof typeof CategoriesModel]: UnwrapSchema<(typeof CategoriesModel)[k]>
}
