import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  LimitExceededExceptionSchema,
  AcceleratorNotFoundExceptionSchema,
  InvalidPortRangeExceptionSchema,
  CreateListenerResponseSchema,
  CreateListenerRequestSchema,
} from '../components'

export const xAmzTargetGlobalAcceleratorV20180706CreateListenerHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.CreateListener',
  describeRoute({
    operationId: 'CreateListener',
    description:
      'Create a listener to process inbound connections from clients to an accelerator. Connections arrive to assigned static IP addresses on a port, port range, or list of port ranges that you specify. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateListenerResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidArgumentException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidArgumentExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'AcceleratorNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AcceleratorNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidPortRangeException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidPortRangeExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InternalServiceErrorException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServiceErrorExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('GlobalAccelerator_V20180706.CreateListener'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateListenerRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
