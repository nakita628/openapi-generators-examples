import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const logsRouter = t.router({
  getLogsService: t.procedure
    .input(
      type({
        service: "'frigate' | 'nginx' | 'go2rtc'",
        'download?': 'string | null',
        'stream?': 'boolean | null',
        'start?': 'number.integer | null',
        'end?': 'number.integer | null',
      }),
    )
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
