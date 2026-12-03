import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDownloadDBLogFilePortionRouter = t.router({
  getActionDownloadDBLogFilePortion: t.procedure
    .input(
      type({
        DBInstanceIdentifier: 'string',
        LogFileName: 'string',
        'Marker?': 'string',
        'NumberOfLines?': 'number.integer',
        Action: "'DownloadDBLogFilePortion'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDownloadDBLogFilePortion: t.procedure
    .input(
      type({
        'NumberOfLines?': 'string',
        'Marker?': 'string',
        Action: "'DownloadDBLogFilePortion'",
        Version: "'2014-10-31'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
