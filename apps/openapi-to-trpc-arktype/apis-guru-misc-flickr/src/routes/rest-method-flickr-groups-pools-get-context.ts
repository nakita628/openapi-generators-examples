import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ContextPhotoSchema, StatSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrGroupsPoolsGetContextRouter = t.router({
  getRestMethodFlickrGroupsPoolsGetContext: t.procedure
    .input(
      type({
        api_key: 'string',
        photo_id: type('string').and(/^[0-9]+$/),
        'group_id?': type('string').and(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/),
      }),
    )
    .output(
      type({
        'count?': type({ '_content?': 'string' }),
        'nextphoto?': ContextPhotoSchema,
        'prevphoto?': ContextPhotoSchema,
        'stat?': StatSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
