import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundExceptionSchema,
  DescribeCopyProductStatusOutputSchema,
  DescribeCopyProductStatusInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceDescribeCopyProductStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeCopyProductStatus',
    describeRoute({
      operationId: 'DescribeCopyProductStatus',
      description: 'Gets the status of the specified copy product operation.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeCopyProductStatusOutputSchema) },
          },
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
        'x-amz-target': z.literal('AWS242ServiceCatalogService.DescribeCopyProductStatus'),
      }),
    ),
    validator('json', DescribeCopyProductStatusInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
