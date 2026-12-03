import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AlexaForBusiness.PutInvitationConfiguration'),
    }),
  ),
  validator('json', PutInvitationConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
