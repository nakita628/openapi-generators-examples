import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DirectConnectServerExceptionSchema,
  DirectConnectClientExceptionSchema,
  ConnectionSchema,
  UpdateConnectionRequestSchema,
} from '../components'

export const xAmzTargetOvertureServiceUpdateConnectionHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.UpdateConnection',
  describeRoute({
    operationId: 'UpdateConnection',
    description:
      "<p>Updates the Direct Connect dedicated connection configuration.</p> <p>You can update the following parameters for a connection:</p> <ul> <li> <p>The connection name</p> </li> <li> <p>The connection's MAC Security (MACsec) encryption mode.</p> </li> </ul>",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ConnectionSchema) } },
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
      'x-amz-target': "'OvertureService.UpdateConnection'",
    }),
  ),
  validator('json', UpdateConnectionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
