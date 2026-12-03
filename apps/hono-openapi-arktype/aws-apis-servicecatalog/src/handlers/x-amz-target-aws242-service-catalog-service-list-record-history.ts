import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWS242ServiceCatalogService.ListRecordHistory'",
    }),
  ),
  validator('json', ListRecordHistoryInputSchema),
  (c) => { throw new Error('Not implemented') },
)
