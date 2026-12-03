import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  NotFoundExceptionSchema,
  NameInUseExceptionSchema,
  UpdateRoomResponseSchema,
  UpdateRoomRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessUpdateRoomHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.UpdateRoom',
  describeRoute({
    operationId: 'UpdateRoom',
    description: 'Updates room details by room ARN.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateRoomResponseSchema) } },
      },
      '480': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
      },
      '481': {
        description: 'NameInUseException',
        content: { 'application/json': { schema: resolver(NameInUseExceptionSchema) } },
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
      'x-amz-target': z.literal('AlexaForBusiness.UpdateRoom'),
    }),
  ),
  validator('json', UpdateRoomRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
