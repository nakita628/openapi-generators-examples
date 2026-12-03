import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AlexaForBusiness.CreateConferenceProvider'),
    }),
  ),
  validator('json', CreateConferenceProviderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
