import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ImportApplicationUsageResultSchema,
  S3BucketRegionSchema,
  S3BucketSchema,
  S3KeySchema,
} from '../components'

const t = initTRPC.create()

export const importApplicationUsageRouter = t.router({
  postImportApplicationUsage: t.procedure
    .input(
      type({
        sourceS3Location: type({
          'bucket?': type(S3BucketSchema).and(type('unknown').describe('Name of the bucket.')),
          'key?': type(S3KeySchema).and(type('unknown').describe('Key of the object.')),
          'region?': type(S3BucketRegionSchema).and(
            type('unknown').describe(
              'Region of the bucket. Only required for Regions that are disabled by default. For more infomration about Regions that are disabled by default, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande-manage.html#rande-manage-enable"> Enabling a Region</a> in the <i>AWS General Reference guide</i>.',
            ),
          ),
        }).describe(
          'Represents the Amazon Simple Storage Service (Amazon S3) location where usage data is read from.',
        ),
      }),
    )
    .output(ImportApplicationUsageResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
