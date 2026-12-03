import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  LimitExceededExceptionSchema,
  AlreadyExistsExceptionSchema,
  SendAnnouncementResponseSchema,
  SendAnnouncementRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessSendAnnouncementHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.SendAnnouncement',
  describeRoute({
    operationId: 'SendAnnouncement',
    description:
      'Triggers an asynchronous flow to send text, SSML, or audio announcements to rooms that are identified by a search or filter. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SendAnnouncementResponseSchema)),
          },
        },
      },
      '480': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
          },
        },
      },
      '481': {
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
        'x-amz-target': Schema.Literal('AlexaForBusiness.SendAnnouncement'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(SendAnnouncementRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
