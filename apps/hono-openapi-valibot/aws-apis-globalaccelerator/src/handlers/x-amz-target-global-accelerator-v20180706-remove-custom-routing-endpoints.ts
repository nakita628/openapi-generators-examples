import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  EndpointGroupNotFoundExceptionSchema,
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  EndpointNotFoundExceptionSchema,
  RemoveCustomRoutingEndpointsRequestSchema,
} from '../components'

export const xAmzTargetGlobalAcceleratorV20180706RemoveCustomRoutingEndpointsHandler =
  new Hono().post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.RemoveCustomRoutingEndpoints',
    describeRoute({
      operationId: 'RemoveCustomRoutingEndpoints',
      description: 'Remove endpoints from a custom routing accelerator.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'EndpointGroupNotFoundException',
          content: {
            'application/json': { schema: resolver(EndpointGroupNotFoundExceptionSchema) },
          },
        },
        '481': {
          description: 'EndpointNotFoundException',
          content: { 'application/json': { schema: resolver(EndpointNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) },
          },
        },
        '483': {
          description: 'InvalidArgumentException',
          content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
        },
        '484': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '485': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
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
        'x-amz-target': v.literal('GlobalAccelerator_V20180706.RemoveCustomRoutingEndpoints'),
      }),
    ),
    validator('json', RemoveCustomRoutingEndpointsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
