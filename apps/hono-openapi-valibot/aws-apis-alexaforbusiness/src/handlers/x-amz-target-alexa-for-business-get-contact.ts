import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  NotFoundExceptionSchema,
  GetContactResponseSchema,
  GetContactRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessGetContactHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.GetContact',
  describeRoute({
    operationId: 'GetContact',
    description: 'Gets the contact details by the contact ARN.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetContactResponseSchema) } },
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
      'x-amz-target': v.literal('AlexaForBusiness.GetContact'),
    }),
  ),
  validator('json', GetContactRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
