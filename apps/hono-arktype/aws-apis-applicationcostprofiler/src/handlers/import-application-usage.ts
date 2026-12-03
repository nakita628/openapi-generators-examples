import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { S3BucketSchema, S3KeySchema, S3BucketRegionSchema } from '../components'

export const importApplicationUsageHandler = new Hono().post(
  '/importApplicationUsage',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  sValidator(
    'json',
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
  ),
  (c) => { throw new Error('Not implemented') },
)
