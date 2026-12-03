import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  NotFoundExceptionSchema,
  ConcurrentModificationExceptionSchema,
  RevokeInvitationResponseSchema,
  RevokeInvitationRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessRevokeInvitationHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.RevokeInvitation',
  describeRoute({
    operationId: 'RevokeInvitation',
    description: 'Revokes an invitation and invalidates the enrollment URL.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RevokeInvitationResponseSchema)),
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
        'x-amz-target': Schema.Literal('AlexaForBusiness.RevokeInvitation'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(RevokeInvitationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
