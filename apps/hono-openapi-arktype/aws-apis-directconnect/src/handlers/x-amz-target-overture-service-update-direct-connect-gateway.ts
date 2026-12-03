import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DirectConnectServerExceptionSchema,
  DirectConnectClientExceptionSchema,
  UpdateDirectConnectGatewayResponseSchema,
  UpdateDirectConnectGatewayRequestSchema,
} from '../components'

export const xAmzTargetOvertureServiceUpdateDirectConnectGatewayHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.UpdateDirectConnectGateway',
  describeRoute({
    operationId: 'UpdateDirectConnectGateway',
    description: 'Updates the name of a current Direct Connect gateway.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(UpdateDirectConnectGatewayResponseSchema) },
        },
      },
      '480': {
        description: 'DirectConnectServerException',
        content: { 'application/json': { schema: resolver(DirectConnectServerExceptionSchema) } },
      },
      '481': {
        description: 'DirectConnectClientException',
        content: { 'application/json': { schema: resolver(DirectConnectClientExceptionSchema) } },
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
      'x-amz-target': "'OvertureService.UpdateDirectConnectGateway'",
    }),
  ),
  validator('json', UpdateDirectConnectGatewayRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
