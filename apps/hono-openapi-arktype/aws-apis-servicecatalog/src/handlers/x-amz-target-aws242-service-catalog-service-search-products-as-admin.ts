import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParametersExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SearchProductsAsAdminOutputSchema,
  SearchProductsAsAdminInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceSearchProductsAsAdminHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.SearchProductsAsAdmin',
  describeRoute({
    operationId: 'SearchProductsAsAdmin',
    description: 'Gets information about the products for the specified portfolio or all products.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(SearchProductsAsAdminOutputSchema) } },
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
      'x-amz-target': "'AWS242ServiceCatalogService.SearchProductsAsAdmin'",
    }),
  ),
  validator('json', SearchProductsAsAdminInputSchema),
  (c) => { throw new Error('Not implemented') },
)
