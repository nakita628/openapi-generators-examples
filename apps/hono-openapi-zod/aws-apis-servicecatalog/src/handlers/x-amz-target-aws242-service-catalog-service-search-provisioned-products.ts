import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParametersExceptionSchema,
  SearchProvisionedProductsOutputSchema,
  SearchProvisionedProductsInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceSearchProvisionedProductsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.SearchProvisionedProducts',
    describeRoute({
      operationId: 'SearchProvisionedProducts',
      description:
        'Gets information about the provisioned products that meet the specified criteria.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(SearchProvisionedProductsOutputSchema) },
          },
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
        'x-amz-target': z.literal('AWS242ServiceCatalogService.SearchProvisionedProducts'),
      }),
    ),
    validator('json', SearchProvisionedProductsInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
