import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ArnSchema, ListEventSubscriptionsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceListEventSubscriptionsRouter = t.router({
  postXAmzTargetInspectorServiceListEventSubscriptions: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'resourceArn?': type(ArnSchema).and(
          type('unknown').describe(
            'The ARN of the assessment template for which you want to list the existing event subscriptions.',
          ),
        ),
      }),
    )
    .output(ListEventSubscriptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
