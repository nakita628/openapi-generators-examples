import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GroupSchema, StatSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrGroupsGetInfoRouter = t.router({
  getRestMethodFlickrGroupsGetInfo: t.procedure
    .input(
      type({
        api_key: 'string',
        'group_id?': type('string').and(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/),
        'group_path_alias?': 'string',
        'lang?': 'string',
      }),
    )
    .output(type({ 'group?': GroupSchema, 'stat?': StatSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
