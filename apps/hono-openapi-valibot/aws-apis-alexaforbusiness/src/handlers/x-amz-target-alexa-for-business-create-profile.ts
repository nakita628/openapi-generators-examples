import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  LimitExceededExceptionSchema,
  ConcurrentModificationExceptionSchema,
  AlreadyExistsExceptionSchema,
  CreateProfileResponseSchema,
  CreateProfileRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessCreateProfileHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.CreateProfile',
  describeRoute({
    operationId: 'CreateProfile',
    description: 'Creates a new room profile with the specified details.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateProfileResponseSchema) } },
      },
      '480': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '481': {
        description: 'AlreadyExistsException',
        content: { 'application/json': { schema: resolver(AlreadyExistsExceptionSchema) } },
      },
      '482': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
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
      'x-amz-target': v.literal('AlexaForBusiness.CreateProfile'),
    }),
  ),
  validator('json', CreateProfileRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
