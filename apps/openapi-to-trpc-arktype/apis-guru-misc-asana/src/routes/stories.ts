import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EmptyResponseSchema, StoryBaseSchema, StoryResponseSchema } from '../components'

const t = initTRPC.create()

export const storiesRouter = t.router({
  getStoriesStoryGid: t.procedure
    .input(
      type({
        story_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'limit?': 'number.integer',
        'offset?': 'string',
      }),
    )
    .output(type({ 'data?': StoryResponseSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStoriesStoryGid: t.procedure
    .input(
      type({
        story_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'data?': StoryBaseSchema,
      }),
    )
    .output(type({ 'data?': StoryResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStoriesStoryGid: t.procedure
    .input(type({ story_gid: 'string', 'opt_pretty?': 'boolean', 'opt_fields?': 'string[]' }))
    .output(type({ 'data?': EmptyResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
