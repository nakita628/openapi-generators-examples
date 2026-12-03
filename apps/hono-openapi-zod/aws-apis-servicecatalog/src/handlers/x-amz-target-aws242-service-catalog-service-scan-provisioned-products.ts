import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWS242ServiceCatalogService.ScanProvisionedProducts'),
    }),
  ),
  validator('json', ScanProvisionedProductsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
