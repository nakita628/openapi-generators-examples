import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWS242ServiceCatalogService.RejectPortfolioShare'),
    }),
  ),
  validator('json', RejectPortfolioShareInputSchema),
  (c) => { throw new Error('Not implemented') },
)
