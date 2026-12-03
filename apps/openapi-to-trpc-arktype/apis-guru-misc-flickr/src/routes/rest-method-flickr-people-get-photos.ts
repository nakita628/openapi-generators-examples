import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PhotoSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrPeopleGetPhotosRouter = t.router({
  getRestMethodFlickrPeopleGetPhotos: t.procedure
    .input(
      type({
        api_key: 'string',
        user_id: 'string',
        'safe_search?': 'number',
        'min_upload_date?': 'number',
        'max_upload_date?': 'number',
        'min_taken_date?': 'number',
        'max_taken_date?': 'number',
        'content_type?': 'number',
        'privacy_filter?': 'number',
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
