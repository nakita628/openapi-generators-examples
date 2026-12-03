import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CategorySchema, ChannelSchema, GroupSchema, VideoSchema } from '../components'

const t = initTRPC.create()

export const categoriesRouter = t.router({
  getCategories: t.procedure
    .input(
      type({
        'direction?': "'asc' | 'desc'",
        'page?': 'number',
        'per_page?': 'number',
        'sort?': "'last_video_featured_time' | 'name'",
      }),
    )
    .output(type(CategorySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesCategory: t.procedure
    .input(type({ category: 'string' }))
    .output(CategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesCategoryChannels: t.procedure
    .input(
      type({
        category: 'string',
        'direction?': "'asc' | 'desc'",
        'page?': 'number',
        'per_page?': 'number',
        'query?': 'string',
        'sort?': "'alphabetical' | 'date' | 'followers' | 'videos'",
      }),
    )
    .output(type(ChannelSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesCategoryGroups: t.procedure
    .input(
      type({
        category: 'string',
        'direction?': "'asc' | 'desc'",
        'page?': 'number',
        'per_page?': 'number',
        'query?': 'string',
        'sort?': "'alphabetical' | 'date' | 'members' | 'videos'",
      }),
    )
    .output(type(GroupSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesCategoryVideos: t.procedure
    .input(
      type({
        category: 'string',
        'direction?': "'asc' | 'desc'",
        'filter?': "'conditional_featured' | 'embeddable'",
        'filter_embeddable?': 'boolean',
        'page?': 'number',
        'per_page?': 'number',
        'query?': 'string',
        'sort?':
          "'alphabetical' | 'comments' | 'date' | 'duration' | 'featured' | 'likes' | 'plays' | 'relevant'",
      }),
    )
    .output(type(VideoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesCategoryVideosVideoId: t.procedure
    .input(type({ category: 'string', video_id: 'number' }))
    .output(VideoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
