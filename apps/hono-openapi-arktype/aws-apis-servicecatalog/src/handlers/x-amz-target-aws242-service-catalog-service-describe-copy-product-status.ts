import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWS242ServiceCatalogService.DescribeCopyProductStatus'",
      }),
    ),
    validator('json', DescribeCopyProductStatusInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
