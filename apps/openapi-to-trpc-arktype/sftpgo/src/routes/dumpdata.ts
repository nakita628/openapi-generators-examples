import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ApiResponseSchema, BackupDataSchema, DumpDataScopesSchema } from '../components'

const t = initTRPC.create()

export const dumpdataRouter = t.router({
  getDumpdata: t.procedure
    .input(
      type({
        'output-file?': 'string',
        'output-data?': '0 | 1',
        'indent?': '0 | 1',
        'scopes?': type(DumpDataScopesSchema).array(),
      }),
    )
    .output(type(ApiResponseSchema).or(BackupDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
