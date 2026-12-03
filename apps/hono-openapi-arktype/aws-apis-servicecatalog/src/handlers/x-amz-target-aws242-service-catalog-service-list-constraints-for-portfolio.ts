import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParametersExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ListConstraintsForPortfolioOutputSchema,
  ListConstraintsForPortfolioInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceListConstraintsForPortfolioHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListConstraintsForPortfolio',
    describeRoute({
      operationId: 'ListConstraintsForPortfolio',
      description: 'Lists the constraints for the specified portfolio and product.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListConstraintsForPortfolioOutputSchema) },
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
    validator('query', type({ 'PageSize?': 'string', 'PageToken?': 'string' })),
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
        'x-amz-target': "'AWS242ServiceCatalogService.ListConstraintsForPortfolio'",
      }),
    ),
    validator('json', ListConstraintsForPortfolioInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
