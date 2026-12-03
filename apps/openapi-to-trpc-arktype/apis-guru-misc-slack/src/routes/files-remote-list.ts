import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const filesRemoteListRouter = t.router({
  getFilesRemoteList: t.procedure
    .input(
      type({
        'token?': 'string',
        'channel?': 'string',
        'ts_from?': 'number',
        'ts_to?': 'number',
        'limit?': 'number.integer',
        'cursor?': 'string',
      }),
    )
    .output(
      type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
