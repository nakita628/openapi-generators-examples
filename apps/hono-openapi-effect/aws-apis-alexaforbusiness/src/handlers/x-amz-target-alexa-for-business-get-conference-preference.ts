import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  NotFoundExceptionSchema,
  GetConferencePreferenceResponseSchema,
  GetConferencePreferenceRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessGetConferencePreferenceHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.GetConferencePreference',
  describeRoute({
    operationId: 'GetConferencePreference',
    description: 'Retrieves the existing conference preferences.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetConferencePreferenceResponseSchema)),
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
        'x-amz-target': Schema.Literal('AlexaForBusiness.GetConferencePreference'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetConferencePreferenceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
