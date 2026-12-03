import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  IotEventsInputIdentifierSchema,
  IotSiteWiseInputIdentifierSchema,
  ListInputRoutingsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const inputRoutingsRouter = t.router({
  postInputRoutings: t.procedure
    .input(
      type({
        inputIdentifier: type({
          'iotEventsInputIdentifier?': type(IotEventsInputIdentifierSchema).and(
            type('unknown').describe(' The identifier of the input routed to AWS IoT Events. '),
          ),
          'iotSiteWiseInputIdentifier?': type(IotSiteWiseInputIdentifierSchema).and(
            type('unknown').describe(' The identifer of the input routed from AWS IoT SiteWise. '),
          ),
        }).describe(' The identifer of the input. '),
        'maxResults?': type('number.integer >= 1 & number.integer <= 250').describe(
          ' The maximum number of results to be returned per request. ',
        ),
        'nextToken?': type('string').describe(
          ' The token that you can use to return the next set of results. ',
        ),
      }),
    )
    .output(ListInputRoutingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
