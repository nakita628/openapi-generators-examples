import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundExceptionSchema,
  RejectPortfolioShareOutputSchema,
  RejectPortfolioShareInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceRejectPortfolioShareHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.RejectPortfolioShare',
  describeRoute({
    operationId: 'RejectPortfolioShare',
    description: 'Rejects an offer to share the specified portfolio.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(RejectPortfolioShareOutputSchema) } },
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
      'x-amz-target': "'AWS242ServiceCatalogService.RejectPortfolioShare'",
    }),
  ),
  validator('json', RejectPortfolioShareInputSchema),
  (c) => { throw new Error('Not implemented') },
)
