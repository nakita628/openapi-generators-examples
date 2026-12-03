import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParametersExceptionSchema,
  ListServiceActionsOutputSchema,
  ListServiceActionsInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceListServiceActionsHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActions',
  describeRoute({
    operationId: 'ListServiceActions',
    description: 'Lists all self-service actions.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListServiceActionsOutputSchema) } },
      },
      '480': {
        description: 'InvalidParametersException',
        content: { 'application/json': { schema: resolver(InvalidParametersExceptionSchema) } },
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
      'x-amz-target': v.literal('AWS242ServiceCatalogService.ListServiceActions'),
    }),
  ),
  validator('json', ListServiceActionsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
