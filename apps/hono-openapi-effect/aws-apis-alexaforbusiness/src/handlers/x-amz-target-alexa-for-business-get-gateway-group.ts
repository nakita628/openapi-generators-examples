import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  NotFoundExceptionSchema,
  GetGatewayGroupResponseSchema,
  GetGatewayGroupRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessGetGatewayGroupHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.GetGatewayGroup',
  describeRoute({
    operationId: 'GetGatewayGroup',
    description: 'Retrieves the details of a gateway group.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetGatewayGroupResponseSchema)),
          },
        },
      },
      '480': {
        description: 'NotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AlexaForBusiness.GetGatewayGroup'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetGatewayGroupRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
