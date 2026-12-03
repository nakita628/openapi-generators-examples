import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  NotFoundExceptionSchema,
  GetProfileResponseSchema,
  GetProfileRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessGetProfileHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.GetProfile',
  describeRoute({
    operationId: 'GetProfile',
    description: 'Gets the details of a room profile by profile ARN.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetProfileResponseSchema) } },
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
      'x-amz-target': v.literal('AlexaForBusiness.GetProfile'),
    }),
  ),
  validator('json', GetProfileRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
