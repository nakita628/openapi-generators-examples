import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('OvertureService.UpdateDirectConnectGateway'),
    }),
  ),
  validator('json', UpdateDirectConnectGatewayRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
