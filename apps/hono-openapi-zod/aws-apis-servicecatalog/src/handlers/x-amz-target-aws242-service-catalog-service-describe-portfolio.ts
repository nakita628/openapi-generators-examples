import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundExceptionSchema,
  DescribePortfolioOutputSchema,
  DescribePortfolioInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceDescribePortfolioHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolio',
  describeRoute({
    operationId: 'DescribePortfolio',
    description:
      '<p>Gets information about the specified portfolio.</p> <p>A delegated admin is authorized to invoke this command.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribePortfolioOutputSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
    },
  }),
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
      'x-amz-target': z.literal('AWS242ServiceCatalogService.DescribePortfolio'),
    }),
  ),
  validator('json', DescribePortfolioInputSchema),
  (c) => { throw new Error('Not implemented') },
)
