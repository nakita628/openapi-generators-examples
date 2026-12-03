import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DirectConnectServerExceptionSchema,
  DirectConnectClientExceptionSchema,
  UpdateDirectConnectGatewayAssociationResultSchema,
  UpdateDirectConnectGatewayAssociationRequestSchema,
} from '../components'

export const xAmzTargetOvertureServiceUpdateDirectConnectGatewayAssociationHandler =
  new Hono().post(
    '/#X-Amz-Target=OvertureService.UpdateDirectConnectGatewayAssociation',
    describeRoute({
      operationId: 'UpdateDirectConnectGatewayAssociation',
      description:
        '<p>Updates the specified attributes of the Direct Connect gateway association.</p> <p>Add or remove prefixes from the association.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(UpdateDirectConnectGatewayAssociationResultSchema),
            },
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
        'x-amz-target': "'OvertureService.UpdateDirectConnectGatewayAssociation'",
      }),
    ),
    validator('json', UpdateDirectConnectGatewayAssociationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
