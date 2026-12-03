import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  ListenerNotFoundExceptionSchema,
  DescribeCustomRoutingListenerResponseSchema,
  DescribeCustomRoutingListenerRequestSchema,
} from '../components'

export const xAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingListenerHandler =
  new Hono().post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingListener',
    describeRoute({
      operationId: 'DescribeCustomRoutingListener',
      description: 'The description of a listener for a custom routing accelerator.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DescribeCustomRoutingListenerResponseSchema),
              ),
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
          description: 'ListenerNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListenerNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServiceErrorExceptionSchema)),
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
          'x-amz-target': Schema.Literal(
            'GlobalAccelerator_V20180706.DescribeCustomRoutingListener',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DescribeCustomRoutingListenerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
