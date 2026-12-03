import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ColumnsSchema } from '../components'

const t = initTRPC.create()

export const metadataRouter = t.router({
  getMetadataReportTypeColumns: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        reportType: 'string',
      }),
    )
    .output(ColumnsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
