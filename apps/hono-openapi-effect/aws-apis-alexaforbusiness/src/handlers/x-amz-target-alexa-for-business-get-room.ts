import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { NotFoundExceptionSchema, GetRoomResponseSchema, GetRoomRequestSchema } from '../components'

export const xAmzTargetAlexaForBusinessGetRoomHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.GetRoom',
  describeRoute({
    operationId: 'GetRoom',
    description: 'Gets room details by room ARN.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetRoomResponseSchema)),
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
        'x-amz-target': Schema.Literal('AlexaForBusiness.GetRoom'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetRoomRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
