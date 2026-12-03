import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListDevicesForWirelessDeviceImportTaskResponseSchema } from '../components'

const t = initTRPC.create()

export const wirelessDeviceImportTaskIdRouter = t.router({
  getWirelessDeviceImportTaskId: t.procedure
    .input(
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
        'maxResults?': type('number.integer >= 0 & number.integer <= 250').describe(
          'The maximum number of results to return in this operation.',
        ),
        'nextToken?': type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
        'status?': "'INITIALIZED' | 'PENDING' | 'ONBOARDED' | 'FAILED'",
      }),
    )
    .output(ListDevicesForWirelessDeviceImportTaskResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
