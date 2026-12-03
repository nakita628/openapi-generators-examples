import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParametersExceptionSchema,
  ScanProvisionedProductsOutputSchema,
  ScanProvisionedProductsInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceScanProvisionedProductsHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.ScanProvisionedProducts',
  describeRoute({
    operationId: 'ScanProvisionedProducts',
    description:
      '<p>Lists the provisioned products that are available (not terminated).</p> <p>To use additional filtering, see <a>SearchProvisionedProducts</a>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ScanProvisionedProductsOutputSchema) } },
      },
      '480': {
        description: 'InvalidParametersException',
        content: { 'application/json': { schema: resolver(InvalidParametersExceptionSchema) } },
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
      'x-amz-target': "'AWS242ServiceCatalogService.ScanProvisionedProducts'",
    }),
  ),
  validator('json', ScanProvisionedProductsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
