import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NotFoundExceptionSchema,
  GetConferencePreferenceResponseSchema,
  GetConferencePreferenceRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessGetConferencePreferenceHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.GetConferencePreference',
  describeRoute({
    operationId: 'GetConferencePreference',
    description: 'Retrieves the existing conference preferences.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(GetConferencePreferenceResponseSchema) },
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
      'x-amz-target': "'AlexaForBusiness.GetConferencePreference'",
    }),
  ),
  validator('json', GetConferencePreferenceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
