import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParametersExceptionSchema,
  ResourceNotFoundExceptionSchema,
  GetProvisionedProductOutputsOutputSchema,
  GetProvisionedProductOutputsInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceGetProvisionedProductOutputsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.GetProvisionedProductOutputs',
    describeRoute({
      operationId: 'GetProvisionedProductOutputs',
      description:
        'This API takes either a <code>ProvisonedProductId</code> or a <code>ProvisionedProductName</code>, along with a list of one or more output keys, and responds with the key/value pairs of those outputs.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(GetProvisionedProductOutputsOutputSchema) },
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
    validator('query', v.partial(v.object({ PageSize: v.string(), PageToken: v.string() }))),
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
        'x-amz-target': v.literal('AWS242ServiceCatalogService.GetProvisionedProductOutputs'),
      }),
    ),
    validator('json', GetProvisionedProductOutputsInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
