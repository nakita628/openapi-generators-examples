import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.CreateConferenceProvider'",
    }),
  ),
  validator('json', CreateConferenceProviderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
