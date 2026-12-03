import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DeleteGatewayGroupResponseSchema,
  DeleteGatewayGroupRequestSchema,
  ResourceAssociatedExceptionSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessDeleteGatewayGroupHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.DeleteGatewayGroup',
  describeRoute({
    operationId: 'DeleteGatewayGroup',
    description: 'Deletes a gateway group.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeleteGatewayGroupResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ResourceAssociatedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceAssociatedExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AlexaForBusiness.DeleteGatewayGroup'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteGatewayGroupRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
