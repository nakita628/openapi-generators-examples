import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetResourceShareInvitationsResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const getresourceshareinvitationsRouter = t.router({
  postGetresourceshareinvitations: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'resourceShareInvitationArns?': type(StringSchema)
          .array()
          .describe(
            'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resource share invitations you want information about.',
          ),
        'resourceShareArns?': type(StringSchema)
          .array()
          .describe(
            'Specifies that you want details about invitations only for the resource shares described by this list of <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> ',
          ),
      }),
    )
    .output(GetResourceShareInvitationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
