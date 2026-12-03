import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  NotFoundExceptionSchema,
  GetConferenceProviderResponseSchema,
  GetConferenceProviderRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessGetConferenceProviderHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.GetConferenceProvider',
  describeRoute({
    operationId: 'GetConferenceProvider',
    description: 'Gets details about a specific conference provider.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetConferenceProviderResponseSchema)),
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
        'x-amz-target': Schema.Literal('AlexaForBusiness.GetConferenceProvider'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetConferenceProviderRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
