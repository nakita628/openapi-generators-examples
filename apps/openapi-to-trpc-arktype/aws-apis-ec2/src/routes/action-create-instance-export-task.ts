import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ContainerFormatSchema,
  DiskImageFormatSchema,
  StringSchema,
  TagSpecificationSchema,
} from '../components'

const t = initTRPC.create()

export const ActionCreateInstanceExportTaskRouter = t.router({
  getActionCreateInstanceExportTask: t.procedure
    .input(
      type({
        'Description?': 'string',
        ExportToS3: type({
          'ContainerFormat?': type(ContainerFormatSchema).and(
            type('unknown').describe(
              'The container format used to combine disk images with metadata (such as OVF). If absent, only the disk image is exported.',
            ),
          ),
          'DiskImageFormat?': type(DiskImageFormatSchema).and(
            type('unknown').describe('The format for the exported image.'),
          ),
          'S3Bucket?': type(StringSchema).and(
            type('unknown').describe(
              'The Amazon S3 bucket for the destination image. The destination bucket must exist and have an access control list (ACL) attached that specifies the Region-specific canonical account ID for the <code>Grantee</code>. For more information about the ACL to your S3 bucket, see <a href="https://docs.aws.amazon.com/vm-import/latest/userguide/vmexport.html#vmexport-prerequisites">Prerequisites</a> in the VM Import/Export User Guide.',
            ),
          ),
          'S3Prefix?': type(StringSchema).and(
            type('unknown').describe(
              "The image is written to a single object in the Amazon S3 bucket at the S3 key s3prefix + exportTaskId + '.' + diskImageFormat.",
            ),
          ),
        }).describe('Describes an export instance task.'),
        InstanceId: 'string',
        TargetEnvironment: "'citrix' | 'vmware' | 'microsoft'",
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        Action: "'CreateInstanceExportTask'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateInstanceExportTask: t.procedure
    .input(type({ Action: "'CreateInstanceExportTask'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
