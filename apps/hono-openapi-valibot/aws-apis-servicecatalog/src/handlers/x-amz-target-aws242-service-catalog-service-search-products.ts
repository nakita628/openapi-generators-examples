import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParametersExceptionSchema,
  SearchProductsOutputSchema,
  SearchProductsInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceSearchProductsHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.SearchProducts',
  describeRoute({
    operationId: 'SearchProducts',
    description: 'Gets information about the products to which the caller has access.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(SearchProductsOutputSchema) } },
      },
      '480': {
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
      'x-amz-target': v.literal('AWS242ServiceCatalogService.SearchProducts'),
    }),
  ),
  validator('json', SearchProductsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
