import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  NotFoundExceptionSchema,
  DeleteConferenceProviderResponseSchema,
  DeleteConferenceProviderRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessDeleteConferenceProviderHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.DeleteConferenceProvider',
  describeRoute({
    operationId: 'DeleteConferenceProvider',
    description: 'Deletes a conference provider.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeleteConferenceProviderResponseSchema)),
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
        'x-amz-target': Schema.Literal('AlexaForBusiness.DeleteConferenceProvider'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteConferenceProviderRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
