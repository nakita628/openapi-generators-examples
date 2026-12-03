import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AlexaForBusiness.PutConferencePreference'),
    }),
  ),
  validator('json', PutConferencePreferenceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
