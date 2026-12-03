import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParametersExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UpdateProvisionedProductOutputSchema,
  UpdateProvisionedProductInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceUpdateProvisionedProductHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProduct',
  describeRoute({
    operationId: 'UpdateProvisionedProduct',
    description:
      '<p>Requests updates to the configuration of the specified provisioned product.</p> <p>If there are tags associated with the object, they cannot be updated or added. Depending on the specific updates requested, this operation can update with no interruption, with some interruption, or replace the provisioned product entirely.</p> <p>You can check the status of this request using <a>DescribeRecord</a>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateProvisionedProductOutputSchema) } },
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
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWS242ServiceCatalogService.UpdateProvisionedProduct'",
    }),
  ),
  validator('json', UpdateProvisionedProductInputSchema),
  (c) => { throw new Error('Not implemented') },
)
