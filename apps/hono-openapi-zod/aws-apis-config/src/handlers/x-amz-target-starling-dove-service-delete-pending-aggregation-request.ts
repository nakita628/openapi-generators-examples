import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterValueExceptionSchema,
  DeletePendingAggregationRequestRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceDeletePendingAggregationRequestHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DeletePendingAggregationRequest',
  describeRoute({
    operationId: 'DeletePendingAggregationRequest',
    description:
      'Deletes pending authorization requests for a specified aggregator account in a specified region.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'InvalidParameterValueException',
        content: { 'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) } },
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
      'x-amz-target': z.literal('StarlingDoveService.DeletePendingAggregationRequest'),
    }),
  ),
  validator('json', DeletePendingAggregationRequestRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
