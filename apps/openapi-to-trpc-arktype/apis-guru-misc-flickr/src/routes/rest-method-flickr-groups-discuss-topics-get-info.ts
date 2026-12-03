import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StatSchema, TopicSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrGroupsDiscussTopicsGetInfoRouter = t.router({
  getRestMethodFlickrGroupsDiscussTopicsGetInfo: t.procedure
    .input(
      type({
        api_key: 'string',
        'group_id?': type('string').and(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/),
        topic_id: type('string').and(/^[0-9]+$/),
      }),
    )
    .output(type({ 'stat?': StatSchema, 'topic?': TopicSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
