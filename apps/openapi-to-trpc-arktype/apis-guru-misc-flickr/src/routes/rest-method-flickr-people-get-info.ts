import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PersonSchema, StatSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrPeopleGetInfoRouter = t.router({
  getRestMethodFlickrPeopleGetInfo: t.procedure
    .input(
      type({
        api_key: 'string',
        'user_id?': type('string').and(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/),
      }),
    )
    .output(type({ 'person?': PersonSchema, 'stat?': StatSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
