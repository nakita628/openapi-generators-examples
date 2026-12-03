import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  ListenerNotFoundExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListCustomRoutingEndpointGroupsResponseSchema,
  ListCustomRoutingEndpointGroupsRequestSchema,
} from '../components'

export const xAmzTargetGlobalAcceleratorV20180706ListCustomRoutingEndpointGroupsHandler =
  new Hono().post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingEndpointGroups',
    describeRoute({
      operationId: 'ListCustomRoutingEndpointGroups',
      description:
        'List the endpoint groups that are associated with a listener for a custom routing accelerator. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListCustomRoutingEndpointGroupsResponseSchema) },
          },
        },
        '480': {
          description: 'ListenerNotFoundException',
          content: { 'application/json': { schema: resolver(ListenerNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
        },
        '482': {
          description: 'InvalidArgumentException',
          content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
        },
        '483': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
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
        'x-amz-target': z.literal('GlobalAccelerator_V20180706.ListCustomRoutingEndpointGroups'),
      }),
    ),
    validator('json', ListCustomRoutingEndpointGroupsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
