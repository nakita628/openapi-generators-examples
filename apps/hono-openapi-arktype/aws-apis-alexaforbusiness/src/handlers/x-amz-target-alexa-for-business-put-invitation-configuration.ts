import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.PutInvitationConfiguration'",
    }),
  ),
  validator('json', PutInvitationConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
