import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ResourceInUseExceptionSchema,
  DeleteDatasetRequestSchema,
} from '../components'

export const xAmzTargetAmazonPersonalizeDeleteDatasetHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DeleteDataset',
  describeRoute({
    operationId: 'DeleteDataset',
    description:
      'Deletes a dataset. You can\'t delete a dataset if an associated <code>DatasetImportJob</code> or <code>SolutionVersion</code> is in the CREATE PENDING or IN PROGRESS state. For more information on datasets, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDataset.html">CreateDataset</a>.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'ResourceInUseException',
        content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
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
      'x-amz-target': z.literal('AmazonPersonalize.DeleteDataset'),
    }),
  ),
  validator('json', DeleteDatasetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
