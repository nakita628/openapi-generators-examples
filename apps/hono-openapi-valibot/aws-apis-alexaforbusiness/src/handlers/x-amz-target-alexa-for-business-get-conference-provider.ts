import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  NotFoundExceptionSchema,
  GetConferenceProviderResponseSchema,
  GetConferenceProviderRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessGetConferenceProviderHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.GetConferenceProvider',
  describeRoute({
    operationId: 'GetConferenceProvider',
    description: 'Gets details about a specific conference provider.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetConferenceProviderResponseSchema) } },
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
      'x-amz-target': v.literal('AlexaForBusiness.GetConferenceProvider'),
    }),
  ),
  validator('json', GetConferenceProviderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
