import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NotFoundExceptionSchema,
  PutConferencePreferenceResponseSchema,
  PutConferencePreferenceRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessPutConferencePreferenceHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.PutConferencePreference',
  describeRoute({
    operationId: 'PutConferencePreference',
    description:
      'Sets the conference preferences on a specific conference provider at the account level.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(PutConferencePreferenceResponseSchema) },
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
      'x-amz-target': "'AlexaForBusiness.PutConferencePreference'",
    }),
  ),
  validator('json', PutConferencePreferenceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
