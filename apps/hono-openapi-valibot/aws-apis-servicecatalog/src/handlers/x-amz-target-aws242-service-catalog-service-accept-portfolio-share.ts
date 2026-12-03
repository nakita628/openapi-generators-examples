import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AcceptPortfolioShareOutputSchema,
  AcceptPortfolioShareInputSchema,
  InvalidParametersExceptionSchema,
  ResourceNotFoundExceptionSchema,
  LimitExceededExceptionSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceAcceptPortfolioShareHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.AcceptPortfolioShare',
  describeRoute({
    operationId: 'AcceptPortfolioShare',
    description: 'Accepts an offer to share the specified portfolio.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(AcceptPortfolioShareOutputSchema) } },
      },
      '480': {
        description: 'InvalidParametersException',
        content: { 'application/json': { schema: resolver(InvalidParametersExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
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
      'x-amz-target': v.literal('AWS242ServiceCatalogService.AcceptPortfolioShare'),
    }),
  ),
  validator('json', AcceptPortfolioShareInputSchema),
  (c) => { throw new Error('Not implemented') },
)
