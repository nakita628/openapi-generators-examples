import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      'x-amz-target': z.literal('AWS242ServiceCatalogService.ListServiceActions'),
    }),
  ),
  validator('json', ListServiceActionsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
