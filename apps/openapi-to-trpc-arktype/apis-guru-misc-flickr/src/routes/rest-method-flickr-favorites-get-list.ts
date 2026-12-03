import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PhotoSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrFavoritesGetListRouter = t.router({
  getRestMethodFlickrFavoritesGetList: t.procedure
    .input(
      type({
        api_key: 'string',
        user_id: 'string',
        'min_fave_date?': 'number',
        'max_fave_date?': 'number',
        'page?': 'number',
        'per_page?': 'number',
      }),
    )
    .output(
      type({
        'page?': 'number',
        'pages?': 'number',
        'perpage?': 'number',
        'photos?': type(PhotoSchema).array(),
        'total?': 'number',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
