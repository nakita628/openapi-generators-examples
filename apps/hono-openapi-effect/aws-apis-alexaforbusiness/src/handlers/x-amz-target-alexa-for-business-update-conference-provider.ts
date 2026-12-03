import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  NotFoundExceptionSchema,
  UpdateConferenceProviderResponseSchema,
  UpdateConferenceProviderRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessUpdateConferenceProviderHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.UpdateConferenceProvider',
  describeRoute({
    operationId: 'UpdateConferenceProvider',
    description: "Updates an existing conference provider's settings.",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdateConferenceProviderResponseSchema)),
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
        'x-amz-target': Schema.Literal('AlexaForBusiness.UpdateConferenceProvider'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateConferenceProviderRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
