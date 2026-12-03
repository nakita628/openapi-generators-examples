import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AlreadyExistsExceptionSchema,
  CreateConferenceProviderResponseSchema,
  CreateConferenceProviderRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessCreateConferenceProviderHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.CreateConferenceProvider',
  describeRoute({
    operationId: 'CreateConferenceProvider',
    description: "Adds a new conference provider under the user's AWS account.",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(CreateConferenceProviderResponseSchema) },
        },
      },
      '480': {
        description: 'AlreadyExistsException',
        content: { 'application/json': { schema: resolver(AlreadyExistsExceptionSchema) } },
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
      'x-amz-target': v.literal('AlexaForBusiness.CreateConferenceProvider'),
    }),
  ),
  validator('json', CreateConferenceProviderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
