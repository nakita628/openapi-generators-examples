import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParametersExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ListConstraintsForPortfolioOutputSchema,
  ListConstraintsForPortfolioInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceListConstraintsForPortfolioHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListConstraintsForPortfolio',
    describeRoute({
      operationId: 'ListConstraintsForPortfolio',
      description: 'Lists the constraints for the specified portfolio and product.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListConstraintsForPortfolioOutputSchema) },
          },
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
        'x-amz-target': z.literal('AWS242ServiceCatalogService.ListConstraintsForPortfolio'),
      }),
    ),
    validator('json', ListConstraintsForPortfolioInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
