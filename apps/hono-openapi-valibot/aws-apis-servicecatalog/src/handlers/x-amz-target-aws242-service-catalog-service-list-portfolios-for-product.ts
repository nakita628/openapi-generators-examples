import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('query', v.partial(v.object({ PageSize: v.string(), PageToken: v.string() }))),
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
      'x-amz-target': v.literal('AWS242ServiceCatalogService.ListPortfoliosForProduct'),
    }),
  ),
  validator('json', ListPortfoliosForProductInputSchema),
  (c) => { throw new Error('Not implemented') },
)
