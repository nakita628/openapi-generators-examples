import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParametersExceptionSchema,
  ResourceNotFoundExceptionSchema,
  LimitExceededExceptionSchema,
  TagOptionNotMigratedExceptionSchema,
  UpdatePortfolioOutputSchema,
  UpdatePortfolioInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceUpdatePortfolioHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolio',
  describeRoute({
    operationId: 'UpdatePortfolio',
    description:
      '<p>Updates the specified portfolio.</p> <p>You cannot update a product that was shared with you.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdatePortfolioOutputSchema) } },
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
      '483': {
        description: 'TagOptionNotMigratedException',
        content: { 'application/json': { schema: resolver(TagOptionNotMigratedExceptionSchema) } },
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
      'x-amz-target': "'AWS242ServiceCatalogService.UpdatePortfolio'",
    }),
  ),
  validator('json', UpdatePortfolioInputSchema),
  (c) => { throw new Error('Not implemented') },
)
