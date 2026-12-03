import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalExceptionSchema,
  ListEndpointsResponseSchema,
  ListEndpointsRequestSchema,
} from '../components'

export const xAmzTargetAwsEventsListEndpointsHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.ListEndpoints',
  describeRoute({
    operationId: 'ListEndpoints',
    description:
      'List the global endpoints associated with this account. For more information about global endpoints, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-global-endpoints.html">Making applications Regional-fault tolerant with global endpoints and event replication</a> in the Amazon EventBridge User Guide..',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListEndpointsResponseSchema) } },
      },
      '480': {
        description: 'InternalException',
        content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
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
      'x-amz-target': z.literal('AWSEvents.ListEndpoints'),
    }),
  ),
  validator('json', ListEndpointsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
