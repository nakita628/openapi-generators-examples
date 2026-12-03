import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SearchDevicesFilterSchema, SearchDevicesResponseSchema } from '../components'

const t = initTRPC.create()

export const devicesRouter = t.router({
  postDevices: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        filters: type(type(SearchDevicesFilterSchema).array())
          .and(type('0 <= unknown[] <= 10'))
          .describe('The filter values to use to search for a device.'),
      }),
    )
    .output(SearchDevicesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
