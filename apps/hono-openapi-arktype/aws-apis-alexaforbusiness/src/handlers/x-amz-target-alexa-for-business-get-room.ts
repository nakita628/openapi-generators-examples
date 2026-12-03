import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.GetRoom'",
    }),
  ),
  validator('json', GetRoomRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
