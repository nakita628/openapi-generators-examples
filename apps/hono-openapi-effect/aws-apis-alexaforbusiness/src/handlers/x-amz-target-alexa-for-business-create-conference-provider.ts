import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AlreadyExistsExceptionSchema,
  CreateConferenceProviderResponseSchema,
  CreateConferenceProviderRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessCreateConferenceProviderHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.CreateConferenceProvider',
  describeRoute({
    operationId: 'CreateConferenceProvider',
    description: "Adds a new conference provider under the user's AWS account.",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateConferenceProviderResponseSchema)),
          },
        },
      },
      '480': {
        description: 'AlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AlreadyExistsExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AlexaForBusiness.CreateConferenceProvider'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateConferenceProviderRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
