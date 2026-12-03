import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CreateAccountStatesSchema, ListCreateAccountStatusResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128ListCreateAccountStatusRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128ListCreateAccountStatus: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'States?': type(CreateAccountStatesSchema).and(
          type('unknown').describe(
            "A list of one or more states that you want included in the response. If this parameter isn't present, all requests are included in the response.",
          ),
        ),
      }),
    )
    .output(ListCreateAccountStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
