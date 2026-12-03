import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  NotFoundExceptionSchema,
  PutConferencePreferenceResponseSchema,
  PutConferencePreferenceRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessPutConferencePreferenceHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.PutConferencePreference',
  describeRoute({
    operationId: 'PutConferencePreference',
    description:
      'Sets the conference preferences on a specific conference provider at the account level.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PutConferencePreferenceResponseSchema)),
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
        'x-amz-target': Schema.Literal('AlexaForBusiness.PutConferencePreference'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(PutConferencePreferenceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
