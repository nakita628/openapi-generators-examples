import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        content: { 'application/json': { schema: resolver(SendInvitationResponseSchema) } },
      },
      '480': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InvalidUserStatusException',
        content: { 'application/json': { schema: resolver(InvalidUserStatusExceptionSchema) } },
      },
      '482': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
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
      'x-amz-target': "'AlexaForBusiness.SendInvitation'",
    }),
  ),
  validator('json', SendInvitationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
