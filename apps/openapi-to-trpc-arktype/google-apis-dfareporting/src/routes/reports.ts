import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FileSchema } from '../components'

const t = initTRPC.create()

export const reportsRouter = t.router({
  getReportsReportIdFilesFileId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        reportId: 'string',
        fileId: 'string',
      }),
    )
    .output(FileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
