import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AlbumSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrPhotosetsGetListRouter = t.router({
  getRestMethodFlickrPhotosetsGetList: t.procedure
    .input(type({ api_key: 'string', user_id: 'string', 'page?': 'number', 'per_page?': 'number' }))
    .output(
      type({
        'page?': 'number',
        'pages?': 'number',
        'perpage?': 'number',
        'photosets?': type(AlbumSchema).array(),
        'total?': 'number',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
