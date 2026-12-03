import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NotFoundExceptionSchema,
  DeleteConferenceProviderResponseSchema,
  DeleteConferenceProviderRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessDeleteConferenceProviderHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.DeleteConferenceProvider',
  describeRoute({
    operationId: 'DeleteConferenceProvider',
    description: 'Deletes a conference provider.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DeleteConferenceProviderResponseSchema) },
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.DeleteConferenceProvider'",
    }),
  ),
  validator('json', DeleteConferenceProviderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
