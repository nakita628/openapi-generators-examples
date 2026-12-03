import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListShareInvitationsOutputSchema, UpdateShareInvitationOutputSchema } from '../components'

const t = initTRPC.create()

export const shareInvitationsRouter = t.router({
  getShareInvitations: t.procedure
    .input(
      type({
        'WorkloadNamePrefix?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            'An optional string added to the beginning of each workload name returned in the results.',
          ),
        'LensNamePrefix?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'ShareResourceType?': "'WORKLOAD' | 'LENS'",
        'NextToken?': type('string').describe(
          'The token to use to retrieve the next set of results.',
        ),
        'MaxResults?': 'number.integer >= 1 & number.integer <= 50',
      }),
    )
    .output(ListShareInvitationsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchShareInvitationsShareInvitationId: t.procedure
    .input(
      type({
        ShareInvitationId: type('string').and(/[0-9a-f]{32}/),
        ShareInvitationAction: type("'ACCEPT' | 'REJECT'").describe(
          'Share invitation action taken by contributor.',
        ),
      }),
    )
    .output(UpdateShareInvitationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
