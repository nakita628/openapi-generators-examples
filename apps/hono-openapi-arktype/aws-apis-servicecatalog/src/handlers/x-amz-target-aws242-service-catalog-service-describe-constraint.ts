import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWS242ServiceCatalogService.DescribeConstraint'",
    }),
  ),
  validator('json', DescribeConstraintInputSchema),
  (c) => { throw new Error('Not implemented') },
)
