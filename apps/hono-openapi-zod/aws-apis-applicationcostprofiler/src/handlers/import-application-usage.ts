import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  AccessDeniedExceptionSchema,
  ImportApplicationUsageResultSchema,
  S3BucketSchema,
  S3KeySchema,
  S3BucketRegionSchema,
} from '../components'

export const importApplicationUsageHandler = new Hono().post(
  '/importApplicationUsage',
  describeRoute({
    operationId: 'ImportApplicationUsage',
    description:
      '<p>Ingests application usage data from Amazon Simple Storage Service (Amazon S3).</p> <p>The data must already exist in the S3 location. As part of the action, AWS Application Cost Profiler copies the object from your S3 bucket to an S3 bucket owned by Amazon for processing asynchronously.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ImportApplicationUsageResultSchema) } },
      },
      '480': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '481': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '482': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '483': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
    },
  }),
  validator(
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
  validator(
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
