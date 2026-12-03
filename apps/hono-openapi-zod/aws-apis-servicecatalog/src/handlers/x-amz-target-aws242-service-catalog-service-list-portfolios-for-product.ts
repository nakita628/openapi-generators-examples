import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      'x-amz-target': z.literal('AWS242ServiceCatalogService.ListPortfoliosForProduct'),
    }),
  ),
  validator('json', ListPortfoliosForProductInputSchema),
  (c) => { throw new Error('Not implemented') },
)
