import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TimestampSchema, ViewBillingResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515ViewBillingRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515ViewBilling: t.procedure
    .input(
      type({
        'MaxItems?': 'string',
        'Marker?': 'string',
        'Start?': type(TimestampSchema).and(
          type('unknown').describe(
            'The beginning date and time for the time period for which you want a list of billing records. Specify the date and time in Unix time format and Coordinated Universal time (UTC).',
          ),
        ),
        'End?': type(TimestampSchema).and(
          type('unknown').describe(
            'The end date and time for the time period for which you want a list of billing records. Specify the date and time in Unix time format and Coordinated Universal time (UTC).',
          ),
        ),
      }),
    )
    .output(ViewBillingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
