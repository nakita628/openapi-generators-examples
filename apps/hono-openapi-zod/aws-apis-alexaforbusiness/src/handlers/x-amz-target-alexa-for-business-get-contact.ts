import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AlexaForBusiness.GetContact'),
    }),
  ),
  validator('json', GetContactRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
