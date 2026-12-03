import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DeleteAggregationAuthorizationRequestSchema,
  InvalidParameterValueExceptionSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceDeleteAggregationAuthorizationHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DeleteAggregationAuthorization',
  describeRoute({
    operationId: 'DeleteAggregationAuthorization',
    description:
      'Deletes the authorization granted to the specified configuration aggregator account in a specified region.',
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
      'x-amz-target': z.literal('StarlingDoveService.DeleteAggregationAuthorization'),
    }),
  ),
  validator('json', DeleteAggregationAuthorizationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
