import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParametersExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DescribeProvisionedProductPlanOutputSchema,
  DescribeProvisionedProductPlanInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceDescribeProvisionedProductPlanHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProductPlan',
    describeRoute({
      operationId: 'DescribeProvisionedProductPlan',
      description: 'Gets information about the resource changes for the specified plan.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeProvisionedProductPlanOutputSchema) },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParametersException',
          content: { 'application/json': { schema: resolver(InvalidParametersExceptionSchema) } },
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
        'x-amz-target': "'AWS242ServiceCatalogService.DescribeProvisionedProductPlan'",
      }),
    ),
    validator('json', DescribeProvisionedProductPlanInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
