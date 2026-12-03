import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListPagesByContactResultSchema, SsmContactsArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsListPagesByContactRouter = t.router({
  postXAmzTargetSSMContactsListPagesByContact: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        ContactId: type(SsmContactsArnSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the contact you are retrieving engagements for.',
          ),
        ),
      }),
    )
    .output(ListPagesByContactResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
