import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { S3BucketSchema, S3KeySchema, S3BucketRegionSchema } from '../components'

export const importApplicationUsageHandler = new Hono().post(
  '/importApplicationUsage',
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  sValidator(
    'json',
    z.object({
      sourceS3Location: z
        .object({
          bucket: z
            .intersection(S3BucketSchema, z.any().meta({ description: 'Name of the bucket.' }))
            .exactOptional(),
          key: z
            .intersection(S3KeySchema, z.any().meta({ description: 'Key of the object.' }))
            .exactOptional(),
          region: z
            .intersection(
              S3BucketRegionSchema,
              z
                .any()
                .meta({
                  description:
                    'Region of the bucket. Only required for Regions that are disabled by default. For more infomration about Regions that are disabled by default, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande-manage.html#rande-manage-enable"> Enabling a Region</a> in the <i>AWS General Reference guide</i>.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Represents the Amazon Simple Storage Service (Amazon S3) location where usage data is read from.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
