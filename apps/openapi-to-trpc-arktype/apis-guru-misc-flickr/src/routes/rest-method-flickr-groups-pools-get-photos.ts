import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PhotoSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrGroupsPoolsGetPhotosRouter = t.router({
  getRestMethodFlickrGroupsPoolsGetPhotos: t.procedure
    .input(
      type({
        api_key: 'string',
        'group_id?': type('string').and(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/),
      }),
    )
    .output(type({ 'photos?': type(PhotoSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
