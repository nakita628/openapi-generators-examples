import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AlexaForBusiness.GetConferencePreference'),
    }),
  ),
  validator('json', GetConferencePreferenceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
