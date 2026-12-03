import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundExceptionSchema,
  TagOptionNotMigratedExceptionSchema,
  DescribeTagOptionOutputSchema,
  DescribeTagOptionInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceDescribeTagOptionHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeTagOption',
  describeRoute({
    operationId: 'DescribeTagOption',
    description: 'Gets information about the specified TagOption.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeTagOptionOutputSchema) } },
      },
      '480': {
        description: 'TagOptionNotMigratedException',
        content: { 'application/json': { schema: resolver(TagOptionNotMigratedExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      'x-amz-target': z.literal('AWS242ServiceCatalogService.DescribeTagOption'),
    }),
  ),
  validator('json', DescribeTagOptionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
