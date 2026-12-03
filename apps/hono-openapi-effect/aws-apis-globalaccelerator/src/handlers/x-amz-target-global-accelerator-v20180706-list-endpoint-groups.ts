import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListEndpointGroupsResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ListenerNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListenerNotFoundExceptionSchema)),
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
        description: 'InvalidArgumentException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidArgumentExceptionSchema)),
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
        'x-amz-target': Schema.Literal('GlobalAccelerator_V20180706.ListEndpointGroups'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListEndpointGroupsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
