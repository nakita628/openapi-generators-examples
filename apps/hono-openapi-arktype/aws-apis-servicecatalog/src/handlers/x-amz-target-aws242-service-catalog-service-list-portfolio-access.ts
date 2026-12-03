import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParametersExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ListPortfolioAccessOutputSchema,
  ListPortfolioAccessInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceListPortfolioAccessHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolioAccess',
  describeRoute({
    operationId: 'ListPortfolioAccess',
    description:
      '<p>Lists the account IDs that have access to the specified portfolio.</p> <p>A delegated admin can list the accounts that have access to the shared portfolio. Note that if a delegated admin is de-registered, they can no longer perform this operation.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListPortfolioAccessOutputSchema) } },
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
      'x-amz-target': "'AWS242ServiceCatalogService.ListPortfolioAccess'",
    }),
  ),
  validator('json', ListPortfolioAccessInputSchema),
  (c) => { throw new Error('Not implemented') },
)
