import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListCustomRoutingPortMappingsByDestinationResponseSchema,
  ListCustomRoutingPortMappingsByDestinationRequestSchema,
  EndpointNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappingsByDestinationHandler =
  new Hono().post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappingsByDestination',
    describeRoute({
      operationId: 'ListCustomRoutingPortMappingsByDestination',
      description:
        'List the port mappings for a specific EC2 instance (destination) in a VPC subnet endpoint. The response is the mappings for one destination IP address. This is useful when your subnet endpoint has mappings that span multiple custom routing accelerators in your account, or for scenarios where you only want to list the port mappings for a specific destination instance.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ListCustomRoutingPortMappingsByDestinationResponseSchema),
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
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'EndpointNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EndpointNotFoundExceptionSchema)),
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
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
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
            'GlobalAccelerator_V20180706.ListCustomRoutingPortMappingsByDestination',
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ListCustomRoutingPortMappingsByDestinationRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
