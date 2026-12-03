import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StatSchema, TopicReplySchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrGroupsDiscussRepliesGetInfoRouter = t.router({
  getRestMethodFlickrGroupsDiscussRepliesGetInfo: t.procedure
    .input(
      type({
        api_key: 'string',
        'group_id?': type('string').and(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/),
        topic_id: type('string').and(/^[0-9]+$/),
        reply_id: type('string').and(/^[0-9]+$/),
      }),
    )
    .output(type({ 'reply?': TopicReplySchema, 'stat?': StatSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
