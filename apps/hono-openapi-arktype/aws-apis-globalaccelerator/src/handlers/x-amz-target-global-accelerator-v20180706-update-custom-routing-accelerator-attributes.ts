import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  AccessDeniedExceptionSchema,
  AcceleratorNotFoundExceptionSchema,
  UpdateCustomRoutingAcceleratorAttributesResponseSchema,
  UpdateCustomRoutingAcceleratorAttributesRequestSchema,
} from '../components'

export const xAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingAcceleratorAttributesHandler =
  new Hono().post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAcceleratorAttributes',
    describeRoute({
      operationId: 'UpdateCustomRoutingAcceleratorAttributes',
      description: 'Update the attributes for a custom routing accelerator. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(UpdateCustomRoutingAcceleratorAttributesResponseSchema),
            },
          },
        },
        '480': {
          description: 'AcceleratorNotFoundException',
          content: { 'application/json': { schema: resolver(AcceleratorNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) },
          },
        },
        '482': {
          description: 'InvalidArgumentException',
          content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
        },
        '483': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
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
        'x-amz-target': "'GlobalAccelerator_V20180706.UpdateCustomRoutingAcceleratorAttributes'",
      }),
    ),
    validator('json', UpdateCustomRoutingAcceleratorAttributesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
