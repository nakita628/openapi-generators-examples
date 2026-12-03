import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParametersExceptionSchema,
  ListPortfoliosOutputSchema,
  ListPortfoliosInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceListPortfoliosHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolios',
  describeRoute({
    operationId: 'ListPortfolios',
    description: 'Lists all portfolios in the catalog.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListPortfoliosOutputSchema) } },
      },
      '480': {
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
      'x-amz-target': z.literal('AWS242ServiceCatalogService.ListPortfolios'),
    }),
  ),
  validator('json', ListPortfoliosInputSchema),
  (c) => { throw new Error('Not implemented') },
)
