import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  NotFoundExceptionSchema,
  ConcurrentModificationExceptionSchema,
  SendInvitationResponseSchema,
  SendInvitationRequestSchema,
  InvalidUserStatusExceptionSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessSendInvitationHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.SendInvitation',
  describeRoute({
    operationId: 'SendInvitation',
    description:
      'Sends an enrollment invitation email with a URL to a user. The URL is valid for 30 days or until you call this operation again, whichever comes first. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SendInvitationResponseSchema)),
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
        description: 'InvalidUserStatusException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidUserStatusExceptionSchema)),
          },
        },
      },
      '482': {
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
        'x-amz-target': Schema.Literal('AlexaForBusiness.SendInvitation'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(SendInvitationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
