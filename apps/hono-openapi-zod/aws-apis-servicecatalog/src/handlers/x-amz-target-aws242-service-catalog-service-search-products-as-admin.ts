import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator(
    'query',
    z.object({ PageSize: z.string().exactOptional(), PageToken: z.string().exactOptional() }),
  ),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWS242ServiceCatalogService.SearchProductsAsAdmin'),
    }),
  ),
  validator('json', SearchProductsAsAdminInputSchema),
  (c) => { throw new Error('Not implemented') },
)
