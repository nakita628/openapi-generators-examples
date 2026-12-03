import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  NotFoundExceptionSchema,
  ConcurrentModificationExceptionSchema,
  PutInvitationConfigurationResponseSchema,
  PutInvitationConfigurationRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessPutInvitationConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.PutInvitationConfiguration',
  describeRoute({
    operationId: 'PutInvitationConfiguration',
    description:
      'Configures the email template for the user enrollment invitation with the specified attributes.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PutInvitationConfigurationResponseSchema)),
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
        description: 'ConcurrentModificationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AlexaForBusiness.PutInvitationConfiguration'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(PutInvitationConfigurationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
