import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EmptySchema, ProfileSchema } from '../components'

const t = initTRPC.create()

export const profilesRouter = t.router({
  getProfilesProfileId: t.procedure
    .input(type({ profileId: 'string' }))
    .output(ProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsProfilesProfileId: t.procedure
    .input(type({ profileId: 'string', body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProfilesProfileId: t.procedure
    .input(type({ profileId: 'string' }))
    .output(ProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
