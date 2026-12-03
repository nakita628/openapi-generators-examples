import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.GetGateway'",
    }),
  ),
  validator('json', GetGatewayRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
