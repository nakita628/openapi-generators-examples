import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListWirelessDeviceImportTasksResponseSchema } from '../components'

const t = initTRPC.create()

export const wirelessDeviceImportTasksRouter = t.router({
  getWirelessDeviceImportTasks: t.procedure
    .input(
      type({
        'maxResults?': type('number.integer >= 0 & number.integer <= 250').describe(
          'The maximum number of results to return in this operation.',
        ),
        'nextToken?': type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      }),
    )
    .output(ListWirelessDeviceImportTasksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
