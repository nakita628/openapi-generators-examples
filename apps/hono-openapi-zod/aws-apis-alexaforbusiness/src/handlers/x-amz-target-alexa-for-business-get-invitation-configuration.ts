import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AlexaForBusiness.GetInvitationConfiguration'),
    }),
  ),
  validator('json', GetInvitationConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
