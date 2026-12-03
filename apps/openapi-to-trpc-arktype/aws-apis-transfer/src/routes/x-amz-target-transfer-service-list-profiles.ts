import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListProfilesResponseSchema, ProfileTypeSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceListProfilesRouter = t.router({
  postXAmzTargetTransferServiceListProfiles: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'ProfileType?': type(ProfileTypeSchema).and(
          type('unknown').describe(
            'Indicates whether to list only <code>LOCAL</code> type profiles or only <code>PARTNER</code> type profiles. If not supplied in the request, the command lists all types of profiles.',
          ),
        ),
      }),
    )
    .output(ListProfilesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
