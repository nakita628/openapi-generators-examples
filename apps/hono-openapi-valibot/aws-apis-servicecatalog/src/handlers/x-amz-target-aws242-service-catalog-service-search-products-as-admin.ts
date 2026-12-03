import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      'x-amz-target': v.literal('AWS242ServiceCatalogService.SearchProductsAsAdmin'),
    }),
  ),
  validator('json', SearchProductsAsAdminInputSchema),
  (c) => { throw new Error('Not implemented') },
)
