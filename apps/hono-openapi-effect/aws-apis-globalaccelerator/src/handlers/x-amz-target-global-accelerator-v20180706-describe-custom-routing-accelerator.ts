import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  AcceleratorNotFoundExceptionSchema,
  DescribeCustomRoutingAcceleratorResponseSchema,
  DescribeCustomRoutingAcceleratorRequestSchema,
} from '../components'

export const xAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAcceleratorHandler =
  new Hono().post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAccelerator',
    describeRoute({
      operationId: 'DescribeCustomRoutingAccelerator',
      description: 'Describe a custom routing accelerator. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DescribeCustomRoutingAcceleratorResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'AcceleratorNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AcceleratorNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServiceErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidArgumentException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidArgumentExceptionSchema)),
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
            'GlobalAccelerator_V20180706.DescribeCustomRoutingAccelerator',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DescribeCustomRoutingAcceleratorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
