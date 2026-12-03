import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AlexaForBusiness.CreateProfile'),
    }),
  ),
  validator('json', CreateProfileRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
