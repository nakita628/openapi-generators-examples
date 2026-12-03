import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  EndpointGroupNotFoundExceptionSchema,
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  DenyCustomRoutingTrafficRequestSchema,
} from '../components'

export const xAmzTargetGlobalAcceleratorV20180706DenyCustomRoutingTrafficHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.DenyCustomRoutingTraffic',
  describeRoute({
    operationId: 'DenyCustomRoutingTraffic',
    description:
      '<p>Specify the Amazon EC2 instance (destination) IP addresses and ports for a VPC subnet endpoint that cannot receive traffic for a custom routing accelerator. You can deny traffic to all destinations in the VPC endpoint, or deny traffic to a specified list of destination IP addresses and ports. Note that you cannot specify IP addresses or ports outside of the range that you configured for the endpoint group.</p> <p>After you make changes, you can verify that the updates are complete by checking the status of your accelerator: the status changes from IN_PROGRESS to DEPLOYED.</p>',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'EndpointGroupNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EndpointGroupNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidArgumentException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidArgumentExceptionSchema)),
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
        'x-amz-target': Schema.Literal('GlobalAccelerator_V20180706.DenyCustomRoutingTraffic'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DenyCustomRoutingTrafficRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
