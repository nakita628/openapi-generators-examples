import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NotFoundExceptionSchema,
  GetDeviceResponseSchema,
  GetDeviceRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessGetDeviceHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.GetDevice',
  describeRoute({
    operationId: 'GetDevice',
    description: 'Gets the details of a device by device ARN.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetDeviceResponseSchema) } },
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
      'x-amz-target': "'AlexaForBusiness.GetDevice'",
    }),
  ),
  validator('json', GetDeviceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
