import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BackupIdSchema, DescribeBackupsResponseSchema, ServerNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorksCMV20161101DescribeBackupsRouter = t.router({
  postXAmzTargetOpsWorksCMV20161101DescribeBackups: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'BackupId?': type(BackupIdSchema).and(
          type('unknown').describe('Describes a single backup. '),
        ),
        'ServerName?': type(ServerNameSchema).and(
          type('unknown').describe(
            'Returns backups for the server with the specified ServerName. ',
          ),
        ),
      }),
    )
    .output(DescribeBackupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
