import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalExceptionSchema,
  OperationDisabledExceptionSchema,
  PutPartnerEventsResponseSchema,
  PutPartnerEventsRequestSchema,
} from '../components'

export const xAmzTargetAwsEventsPutPartnerEventsHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.PutPartnerEvents',
  describeRoute({
    operationId: 'PutPartnerEvents',
    description:
      "This is used by SaaS partners to write events to a customer's partner event bus. Amazon Web Services customers do not use this operation.",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PutPartnerEventsResponseSchema)),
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
      '481': {
        description: 'OperationDisabledException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OperationDisabledExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AWSEvents.PutPartnerEvents'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(PutPartnerEventsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
