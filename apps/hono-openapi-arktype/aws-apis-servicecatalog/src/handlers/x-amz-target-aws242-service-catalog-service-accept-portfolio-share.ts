import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWS242ServiceCatalogService.AcceptPortfolioShare'",
    }),
  ),
  validator('json', AcceptPortfolioShareInputSchema),
  (c) => { throw new Error('Not implemented') },
)
