import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NotFoundExceptionSchema,
  NameInUseExceptionSchema,
  UpdateGatewayResponseSchema,
  UpdateGatewayRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessUpdateGatewayHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.UpdateGateway',
  describeRoute({
    operationId: 'UpdateGateway',
    description:
      'Updates the details of a gateway. If any optional field is not provided, the existing corresponding value is left unmodified.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateGatewayResponseSchema) } },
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.UpdateGateway'",
    }),
  ),
  validator('json', UpdateGatewayRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
