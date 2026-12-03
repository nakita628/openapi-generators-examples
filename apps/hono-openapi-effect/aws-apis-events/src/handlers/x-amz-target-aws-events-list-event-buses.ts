import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalExceptionSchema,
  ListEventBusesResponseSchema,
  ListEventBusesRequestSchema,
} from '../components'

export const xAmzTargetAwsEventsListEventBusesHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.ListEventBuses',
  describeRoute({
    operationId: 'ListEventBuses',
    description:
      'Lists all the event buses in your account, including the default event bus, custom event buses, and partner event buses.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListEventBusesResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InternalException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AWSEvents.ListEventBuses'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListEventBusesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
