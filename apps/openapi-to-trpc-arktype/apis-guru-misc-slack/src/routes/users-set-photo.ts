import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const usersSetPhotoRouter = t.router({
  postUsersSetPhoto: t.procedure
    .output(
      type({
        ok: DefsOkTrueSchema,
        profile: type({
          avatar_hash: type('string').and(/^[0-9a-f]{12}$/),
          image_1024: 'string.url',
          image_192: 'string.url',
          image_24: 'string.url',
          image_32: 'string.url',
          image_48: 'string.url',
          image_512: 'string.url',
          image_72: 'string.url',
          image_original: 'string.url',
          '+': 'reject',
        }),
        '+': 'reject',
      }).describe('Schema for successful response from users.setPhoto method'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
