import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AlexaForBusiness.RevokeInvitation'),
    }),
  ),
  validator('json', RevokeInvitationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
