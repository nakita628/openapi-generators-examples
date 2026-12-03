import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('query', type({ 'PageSize?': 'string', 'PageToken?': 'string' })),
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
        'x-amz-target': "'AWS242ServiceCatalogService.SearchProvisionedProducts'",
      }),
    ),
    validator('json', SearchProvisionedProductsInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
