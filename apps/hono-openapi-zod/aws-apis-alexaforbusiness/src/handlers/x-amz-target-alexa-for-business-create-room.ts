import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  LimitExceededExceptionSchema,
  AlreadyExistsExceptionSchema,
  CreateRoomResponseSchema,
  CreateRoomRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessCreateRoomHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.CreateRoom',
  describeRoute({
    operationId: 'CreateRoom',
    description: 'Creates a room with the specified details.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateRoomResponseSchema) } },
      },
      '480': {
        description: 'AlreadyExistsException',
        content: { 'application/json': { schema: resolver(AlreadyExistsExceptionSchema) } },
      },
      '481': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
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
      'x-amz-target': z.literal('AlexaForBusiness.CreateRoom'),
    }),
  ),
  validator('json', CreateRoomRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
