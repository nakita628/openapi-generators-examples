import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  GetConnectionStatusResponseSchema,
  GetConnectionStatusRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmGetConnectionStatusHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetConnectionStatus',
  describeRoute({
    operationId: 'GetConnectionStatus',
    description:
      'Retrieves the Session Manager connection status for a managed node to determine whether it is running and ready to receive Session Manager connections.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetConnectionStatusResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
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
        'x-amz-target': Schema.Literal('AmazonSSM.GetConnectionStatus'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetConnectionStatusRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
