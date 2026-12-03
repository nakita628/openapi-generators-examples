import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AlexaForBusiness.SendAnnouncement'),
    }),
  ),
  validator('json', SendAnnouncementRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
