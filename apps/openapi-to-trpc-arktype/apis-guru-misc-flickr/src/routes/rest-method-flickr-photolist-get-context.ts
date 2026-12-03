import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ContextPhotoSchema, StatSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrPhotolistGetContextRouter = t.router({
  getRestMethodFlickrPhotolistGetContext: t.procedure
    .input(
      type({ api_key: 'string', photo_id: type('string').and(/^[0-9]+$/), photolist_id: 'string' }),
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
