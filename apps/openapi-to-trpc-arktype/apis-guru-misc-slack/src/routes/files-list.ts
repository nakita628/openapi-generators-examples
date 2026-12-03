import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsFileSchema, ObjsPagingSchema } from '../components'

const t = initTRPC.create()

export const filesListRouter = t.router({
  getFilesList: t.procedure
    .input(
      type({
        'token?': 'string',
        'user?': 'string',
        'channel?': 'string',
        'ts_from?': 'number',
        'ts_to?': 'number',
        'types?': 'string',
        'count?': 'string',
        'page?': 'string',
        'show_files_hidden_by_limit?': 'boolean',
      }),
    )
    .output(
      type({
        files: type(type(ObjsFileSchema).array())
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ok: DefsOkTrueSchema,
        paging: ObjsPagingSchema,
        '+': 'reject',
      }).describe('Schema for successful response from files.list method'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
