import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AlexaForBusiness.UpdateRoom'),
    }),
  ),
  validator('json', UpdateRoomRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
