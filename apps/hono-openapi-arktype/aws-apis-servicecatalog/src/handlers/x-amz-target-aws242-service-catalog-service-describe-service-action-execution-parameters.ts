import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParametersExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DescribeServiceActionExecutionParametersOutputSchema,
  DescribeServiceActionExecutionParametersInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceDescribeServiceActionExecutionParametersHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceActionExecutionParameters',
    describeRoute({
      operationId: 'DescribeServiceActionExecutionParameters',
      description:
        'Finds the default parameters for a specific self-service action on a specific provisioned product and returns a map of the results to the user.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DescribeServiceActionExecutionParametersOutputSchema),
            },
          },
        },
        '480': {
          description: 'InvalidParametersException',
          content: { 'application/json': { schema: resolver(InvalidParametersExceptionSchema) } },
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
        'x-amz-target': "'AWS242ServiceCatalogService.DescribeServiceActionExecutionParameters'",
      }),
    ),
    validator('json', DescribeServiceActionExecutionParametersInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
