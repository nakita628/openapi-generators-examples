import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TopicSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrGroupsDiscussTopicsGetListRouter = t.router({
  getRestMethodFlickrGroupsDiscussTopicsGetList: t.procedure
    .input(
      type({
        api_key: 'string',
        'group_id?': type('string').and(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/),
        'page?': 'number',
        'per_page?': 'number',
      }),
    )
    .output(
      type({
        'iconfarm?': 'number',
        'iconserver?': 'number',
        'ispoolmoderated?': 'boolean',
        'lang?': 'string',
        'members?': 'number',
        'name?': 'string',
        'page?': 'number',
        'pages?': 'number',
        'per_page?': 'number',
        'privacy?': 'number',
        'topics?': type(TopicSchema).array(),
        'total?': 'number',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
