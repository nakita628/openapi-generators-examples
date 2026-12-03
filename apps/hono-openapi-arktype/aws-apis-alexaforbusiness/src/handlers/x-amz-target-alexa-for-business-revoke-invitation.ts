import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        content: { 'application/json': { schema: resolver(RevokeInvitationResponseSchema) } },
      },
      '480': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
      },
      '481': {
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
      'x-amz-target': "'AlexaForBusiness.RevokeInvitation'",
    }),
  ),
  validator('json', RevokeInvitationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
