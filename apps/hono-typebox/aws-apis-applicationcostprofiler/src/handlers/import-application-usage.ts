import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { S3BucketSchema, S3KeySchema, S3BucketRegionSchema } from '../components'

export const importApplicationUsageHandler = new Hono().post(
  '/importApplicationUsage',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      sourceS3Location: Type.Object(
        {
          bucket: Type.Optional(
            Type.Intersect([S3BucketSchema, Type.Any({ description: 'Name of the bucket.' })]),
          ),
          key: Type.Optional(
            Type.Intersect([S3KeySchema, Type.Any({ description: 'Key of the object.' })]),
          ),
          region: Type.Optional(
            Type.Intersect([
              S3BucketRegionSchema,
              Type.Any({
                description:
                  'Region of the bucket. Only required for Regions that are disabled by default. For more infomration about Regions that are disabled by default, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande-manage.html#rande-manage-enable"> Enabling a Region</a> in the <i>AWS General Reference guide</i>.',
              }),
            ]),
          ),
        },
        {
          description:
            'Represents the Amazon Simple Storage Service (Amazon S3) location where usage data is read from.',
        },
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
