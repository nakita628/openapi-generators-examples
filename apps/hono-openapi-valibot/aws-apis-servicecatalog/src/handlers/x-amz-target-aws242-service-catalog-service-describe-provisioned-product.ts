import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParametersExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DescribeProvisionedProductOutputSchema,
  DescribeProvisionedProductInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceDescribeProvisionedProductHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProduct',
    describeRoute({
      operationId: 'DescribeProvisionedProduct',
      description: 'Gets information about the specified provisioned product.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeProvisionedProductOutputSchema) },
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
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal('AWS242ServiceCatalogService.DescribeProvisionedProduct'),
      }),
    ),
    validator('json', DescribeProvisionedProductInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
