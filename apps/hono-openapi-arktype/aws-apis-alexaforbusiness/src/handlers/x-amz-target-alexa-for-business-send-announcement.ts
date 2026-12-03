import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        content: { 'application/json': { schema: resolver(SendAnnouncementResponseSchema) } },
      },
      '480': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '481': {
        description: 'AlreadyExistsException',
        content: { 'application/json': { schema: resolver(AlreadyExistsExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.SendAnnouncement'",
    }),
  ),
  validator('json', SendAnnouncementRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
