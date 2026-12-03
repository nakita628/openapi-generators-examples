import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator(
    'query',
    z.object({ PageSize: z.string().exactOptional(), PageToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('AWS242ServiceCatalogService.ListBudgetsForResource'),
    }),
  ),
  validator('json', ListBudgetsForResourceInputSchema),
  (c) => { throw new Error('Not implemented') },
)
