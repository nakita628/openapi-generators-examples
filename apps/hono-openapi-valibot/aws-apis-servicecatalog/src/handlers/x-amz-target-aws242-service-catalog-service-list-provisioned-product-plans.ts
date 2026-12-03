import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParametersExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ListProvisionedProductPlansOutputSchema,
  ListProvisionedProductPlansInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceListProvisionedProductPlansHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListProvisionedProductPlans',
    describeRoute({
      operationId: 'ListProvisionedProductPlans',
      description:
        'Lists the plans for the specified provisioned product or all plans to which the user has access.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListProvisionedProductPlansOutputSchema) },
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
        'x-amz-target': v.literal('AWS242ServiceCatalogService.ListProvisionedProductPlans'),
      }),
    ),
    validator('json', ListProvisionedProductPlansInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
