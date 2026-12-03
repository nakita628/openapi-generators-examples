import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AlexaForBusiness.DeleteConferenceProvider'),
    }),
  ),
  validator('json', DeleteConferenceProviderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
