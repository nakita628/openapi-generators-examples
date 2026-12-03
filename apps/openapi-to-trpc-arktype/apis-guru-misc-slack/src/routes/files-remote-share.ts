import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const filesRemoteShareRouter = t.router({
  getFilesRemoteShare: t.procedure
    .input(
      type({
        'token?': 'string',
        'file?': 'string',
        'external_id?': 'string',
        'channels?': 'string',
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
