import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StorySchema } from '../components'

const t = initTRPC.create()

export const storiesRouter = t.router({
  getStories: t.procedure
    .input(
      type({
        'page?': 'number.integer >= 1',
        'per_page?': 'number.integer >= 1 & number.integer <= 50',
        'sort_by?': 'string',
        'latitude?': 'number',
        'longitude?': 'number',
        'device_pixel_ratio?': 'number',
      }),
    )
    .output(type({ 'stories?': type(StorySchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStories: t.procedure.output(StorySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStoriesStoryId: t.procedure
    .input(type({ story_id: 'string', 'device_pixel_ratio?': 'number' }))
    .output(StorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStoriesStoryIdLike: t.procedure
    .input(type({ story_id: 'string', 'device_pixel_ratio?': 'number' }))
    .output(StorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStoriesStoryIdUnlike: t.procedure
    .input(type({ story_id: 'string', 'device_pixel_ratio?': 'number' }))
    .output(StorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoriesStoryIdViewed: t.procedure.input(type({ story_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
