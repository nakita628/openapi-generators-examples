import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParametersExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ListBudgetsForResourceOutputSchema,
  ListBudgetsForResourceInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceListBudgetsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.ListBudgetsForResource',
  describeRoute({
    operationId: 'ListBudgetsForResource',
    description: 'Lists all the budgets associated to the specified resource.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListBudgetsForResourceOutputSchema) } },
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
      'x-amz-target': v.literal('AWS242ServiceCatalogService.ListBudgetsForResource'),
    }),
  ),
  validator('json', ListBudgetsForResourceInputSchema),
  (c) => { throw new Error('Not implemented') },
)
