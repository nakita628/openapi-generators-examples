import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  NotFoundExceptionSchema,
  UpdateConferenceProviderResponseSchema,
  UpdateConferenceProviderRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessUpdateConferenceProviderHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.UpdateConferenceProvider',
  describeRoute({
    operationId: 'UpdateConferenceProvider',
    description: "Updates an existing conference provider's settings.",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(UpdateConferenceProviderResponseSchema) },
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
      'x-amz-target': z.literal('AlexaForBusiness.UpdateConferenceProvider'),
    }),
  ),
  validator('json', UpdateConferenceProviderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
