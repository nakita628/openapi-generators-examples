import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { S3BucketSchema, S3KeySchema, S3BucketRegionSchema } from '../components'

export const importApplicationUsageHandler = new Hono().post(
  '/importApplicationUsage',
  sValidator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  sValidator(
    'json',
    v.object({
      sourceS3Location: v.pipe(
        v.partial(
          v.object({
            bucket: v.intersect([
              S3BucketSchema,
              v.pipe(v.any(), v.description('Name of the bucket.')),
            ]),
            key: v.intersect([S3KeySchema, v.pipe(v.any(), v.description('Key of the object.'))]),
            region: v.intersect([
              S3BucketRegionSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Region of the bucket. Only required for Regions that are disabled by default. For more infomration about Regions that are disabled by default, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande-manage.html#rande-manage-enable"> Enabling a Region</a> in the <i>AWS General Reference guide</i>.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Represents the Amazon Simple Storage Service (Amazon S3) location where usage data is read from.',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
