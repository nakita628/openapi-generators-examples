import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParametersExceptionSchema,
  ListRecordHistoryOutputSchema,
  ListRecordHistoryInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceListRecordHistoryHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.ListRecordHistory',
  describeRoute({
    operationId: 'ListRecordHistory',
    description: 'Lists the specified requests or all performed requests.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListRecordHistoryOutputSchema) } },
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
      'x-amz-target': z.literal('AWS242ServiceCatalogService.ListRecordHistory'),
    }),
  ),
  validator('json', ListRecordHistoryInputSchema),
  (c) => { throw new Error('Not implemented') },
)
