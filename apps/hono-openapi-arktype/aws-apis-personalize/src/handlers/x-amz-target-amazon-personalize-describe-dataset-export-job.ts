import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DescribeDatasetExportJobResponseSchema,
  DescribeDatasetExportJobRequestSchema,
} from '../components'

export const xAmzTargetAmazonPersonalizeDescribeDatasetExportJobHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DescribeDatasetExportJob',
  describeRoute({
    operationId: 'DescribeDatasetExportJob',
    description:
      'Describes the dataset export job created by <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDatasetExportJob.html">CreateDatasetExportJob</a>, including the export job status.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeDatasetExportJobResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonPersonalize.DescribeDatasetExportJob'",
    }),
  ),
  validator('json', DescribeDatasetExportJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
