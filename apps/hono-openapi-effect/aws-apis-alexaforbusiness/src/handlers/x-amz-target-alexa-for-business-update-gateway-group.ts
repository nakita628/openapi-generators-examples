import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  NotFoundExceptionSchema,
  NameInUseExceptionSchema,
  UpdateGatewayGroupResponseSchema,
  UpdateGatewayGroupRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessUpdateGatewayGroupHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.UpdateGatewayGroup',
  describeRoute({
    operationId: 'UpdateGatewayGroup',
    description:
      'Updates the details of a gateway group. If any optional field is not provided, the existing corresponding value is left unmodified.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdateGatewayGroupResponseSchema)),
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
      '481': {
        description: 'NameInUseException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NameInUseExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AlexaForBusiness.UpdateGatewayGroup'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateGatewayGroupRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
