import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EndpointGroupNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'EndpointNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EndpointNotFoundExceptionSchema)),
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
        '483': {
          description: 'InvalidArgumentException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidArgumentExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ConflictException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConflictExceptionSchema)),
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
            'GlobalAccelerator_V20180706.RemoveCustomRoutingEndpoints',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RemoveCustomRoutingEndpointsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
