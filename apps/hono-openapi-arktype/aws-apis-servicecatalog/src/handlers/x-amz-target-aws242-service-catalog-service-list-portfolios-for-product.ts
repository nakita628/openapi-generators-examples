import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParametersExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ListPortfoliosForProductOutputSchema,
  ListPortfoliosForProductInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceListPortfoliosForProductHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.ListPortfoliosForProduct',
  describeRoute({
    operationId: 'ListPortfoliosForProduct',
    description: 'Lists all portfolios that the specified product is associated with.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListPortfoliosForProductOutputSchema) } },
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
      'x-amz-target': "'AWS242ServiceCatalogService.ListPortfoliosForProduct'",
    }),
  ),
  validator('json', ListPortfoliosForProductInputSchema),
  (c) => { throw new Error('Not implemented') },
)
