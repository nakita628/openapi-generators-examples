import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { UserProfilePhotosSchema } from '../components'

const t = initTRPC.create()

export const getUserProfilePhotosRouter = t.router({
  postGetUserProfilePhotos: t.procedure
    .input(
      type({
        'limit?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Limits the number of photos to be retrieved. Values between 1-100 are accepted. Defaults to 100.',
        ),
        'offset?': type('number.integer').describe(
          'Sequential number of the first photo to be returned. By default, all photos are returned.',
        ),
        user_id: type('number.integer').describe('Unique identifier of the target user'),
      }),
    )
    .output(type({ ok: 'boolean', result: UserProfilePhotosSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
