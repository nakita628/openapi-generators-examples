import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { NotFoundExceptionSchema, GetRoomResponseSchema, GetRoomRequestSchema } from '../components'

export const xAmzTargetAlexaForBusinessGetRoomHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.GetRoom',
  describeRoute({
    operationId: 'GetRoom',
    description: 'Gets room details by room ARN.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetRoomResponseSchema) } },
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
      'x-amz-target': z.literal('AlexaForBusiness.GetRoom'),
    }),
  ),
  validator('json', GetRoomRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
