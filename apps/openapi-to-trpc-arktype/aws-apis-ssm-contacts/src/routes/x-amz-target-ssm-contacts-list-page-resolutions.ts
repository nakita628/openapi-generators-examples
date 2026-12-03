import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListPageResolutionsResultSchema, SsmContactsArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsListPageResolutionsRouter = t.router({
  postXAmzTargetSSMContactsListPageResolutions: t.procedure
    .input(
      type({
        'NextToken?': 'string',
        PageId: type(SsmContactsArnSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the contact engaged for the incident.',
          ),
        ),
      }),
    )
    .output(ListPageResolutionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
