import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionExportImageRouter = t.router({
  getActionExportImage: t.procedure
    .input(
      type({
        'ClientToken?': 'string',
        'Description?': 'string',
        DiskImageFormat: "'VMDK' | 'RAW' | 'VHD'",
        'DryRun?': 'boolean',
        ImageId: 'string',
        S3ExportLocation: type({
          S3Bucket: type(StringSchema).and(
            type('unknown').describe('The destination Amazon S3 bucket.'),
          ),
          'S3Prefix?': type(StringSchema).and(
            type('unknown').describe('The prefix (logical hierarchy) in the bucket.'),
          ),
        }).describe('Describes the destination for an export image task.'),
        'RoleName?': 'string',
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        Action: "'ExportImage'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionExportImage: t.procedure
    .input(type({ Action: "'ExportImage'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
