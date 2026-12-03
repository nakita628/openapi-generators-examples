import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionStartExportTaskRouter = t.router({
  getActionStartExportTask: t.procedure
    .input(
      type({
        ExportTaskIdentifier: 'string',
        SourceArn: 'string',
        S3BucketName: 'string',
        IamRoleArn: 'string',
        KmsKeyId: 'string',
        'S3Prefix?': 'string',
        'ExportOnly?': type(StringSchema).array(),
        Action: "'StartExportTask'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStartExportTask: t.procedure
    .input(type({ Action: "'StartExportTask'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
