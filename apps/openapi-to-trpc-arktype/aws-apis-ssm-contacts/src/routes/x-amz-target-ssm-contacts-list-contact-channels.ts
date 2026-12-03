import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListContactChannelsResultSchema, SsmContactsArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsListContactChannelsRouter = t.router({
  postXAmzTargetSSMContactsListContactChannels: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        ContactId: type(SsmContactsArnSchema).and(
          type('unknown').describe('The Amazon Resource Name (ARN) of the contact.'),
        ),
      }),
    )
    .output(ListContactChannelsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
