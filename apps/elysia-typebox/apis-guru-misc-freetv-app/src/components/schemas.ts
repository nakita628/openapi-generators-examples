import { t } from 'elysia'

export const NewsItemSchema = t.Object({
  created: t.Optional(t.String({ title: 'News Published Time' })),
  ref: t.Optional(t.String({ title: 'News Url' })),
  thumbnail: t.Optional(t.String({ title: 'News Thumbnail' })),
  title: t.Optional(t.String({ title: 'News Title' })),
})

export const ApiResponseSchema = t.Object(
  {
    getLatestNewsForChatGPT: t.Array(NewsItemSchema, {
      title: 'Result of Latest News',
      description: 'The list of latest news.',
    }),
  },
  { title: 'ApiResponse' },
)
