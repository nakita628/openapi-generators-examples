import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  ListenerNotFoundExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListEndpointGroupsResponseSchema,
  ListEndpointGroupsRequestSchema,
} from '../components'

export const xAmzTargetGlobalAcceleratorV20180706ListEndpointGroupsHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.ListEndpointGroups',
  describeRoute({
    operationId: 'ListEndpointGroups',
    description: 'List the endpoint groups that are associated with a listener. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListEndpointGroupsResponseSchema) } },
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
        content: { 'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'GlobalAccelerator_V20180706.ListEndpointGroups'",
    }),
  ),
  validator('json', ListEndpointGroupsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
