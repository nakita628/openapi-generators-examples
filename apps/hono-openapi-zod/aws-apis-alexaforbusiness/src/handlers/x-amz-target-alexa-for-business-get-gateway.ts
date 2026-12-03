import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  NotFoundExceptionSchema,
  GetGatewayResponseSchema,
  GetGatewayRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessGetGatewayHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.GetGateway',
  describeRoute({
    operationId: 'GetGateway',
    description: 'Retrieves the details of a gateway.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetGatewayResponseSchema) } },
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
      'x-amz-target': z.literal('AlexaForBusiness.GetGateway'),
    }),
  ),
  validator('json', GetGatewayRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
