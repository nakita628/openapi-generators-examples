import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParametersExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ListStackInstancesForProvisionedProductOutputSchema,
  ListStackInstancesForProvisionedProductInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceListStackInstancesForProvisionedProductHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListStackInstancesForProvisionedProduct',
    describeRoute({
      operationId: 'ListStackInstancesForProvisionedProduct',
      description:
        'Returns summary information about stack instances that are associated with the specified <code>CFN_STACKSET</code> type provisioned product. You can filter for stack instances that are associated with a specific Amazon Web Services account name or Region. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(ListStackInstancesForProvisionedProductOutputSchema),
            },
          },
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
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal(
          'AWS242ServiceCatalogService.ListStackInstancesForProvisionedProduct',
        ),
      }),
    ),
    validator('json', ListStackInstancesForProvisionedProductInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
