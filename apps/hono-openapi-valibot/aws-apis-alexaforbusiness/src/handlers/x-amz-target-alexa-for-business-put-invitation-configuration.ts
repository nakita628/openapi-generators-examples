import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          'application/json': { schema: resolver(PutInvitationConfigurationResponseSchema) },
        },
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AlexaForBusiness.PutInvitationConfiguration'),
    }),
  ),
  validator('json', PutInvitationConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
