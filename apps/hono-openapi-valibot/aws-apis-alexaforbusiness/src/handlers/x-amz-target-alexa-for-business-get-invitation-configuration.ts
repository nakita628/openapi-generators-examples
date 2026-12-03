import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  NotFoundExceptionSchema,
  GetInvitationConfigurationResponseSchema,
  GetInvitationConfigurationRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessGetInvitationConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.GetInvitationConfiguration',
  describeRoute({
    operationId: 'GetInvitationConfiguration',
    description:
      'Retrieves the configured values for the user enrollment invitation email template.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(GetInvitationConfigurationResponseSchema) },
        },
      },
      '480': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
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
      'x-amz-target': v.literal('AlexaForBusiness.GetInvitationConfiguration'),
    }),
  ),
  validator('json', GetInvitationConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
