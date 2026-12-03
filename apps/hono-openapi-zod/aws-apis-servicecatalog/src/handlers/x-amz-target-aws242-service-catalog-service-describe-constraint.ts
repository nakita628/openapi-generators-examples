import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundExceptionSchema,
  DescribeConstraintOutputSchema,
  DescribeConstraintInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceDescribeConstraintHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeConstraint',
  describeRoute({
    operationId: 'DescribeConstraint',
    description: 'Gets information about the specified constraint.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeConstraintOutputSchema) } },
      },
      '480': {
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
      'x-amz-target': z.literal('AWS242ServiceCatalogService.DescribeConstraint'),
    }),
  ),
  validator('json', DescribeConstraintInputSchema),
  (c) => { throw new Error('Not implemented') },
)
