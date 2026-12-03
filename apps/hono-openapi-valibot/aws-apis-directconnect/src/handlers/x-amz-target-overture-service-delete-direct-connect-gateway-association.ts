import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DirectConnectServerExceptionSchema,
  DirectConnectClientExceptionSchema,
  DeleteDirectConnectGatewayAssociationResultSchema,
  DeleteDirectConnectGatewayAssociationRequestSchema,
} from '../components'

export const xAmzTargetOvertureServiceDeleteDirectConnectGatewayAssociationHandler =
  new Hono().post(
    '/#X-Amz-Target=OvertureService.DeleteDirectConnectGatewayAssociation',
    describeRoute({
      operationId: 'DeleteDirectConnectGatewayAssociation',
      description:
        '<p>Deletes the association between the specified Direct Connect gateway and virtual private gateway.</p> <p>We recommend that you specify the <code>associationID</code> to delete the association. Alternatively, if you own virtual gateway and a Direct Connect gateway association, you can specify the <code>virtualGatewayId</code> and <code>directConnectGatewayId</code> to delete an association.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DeleteDirectConnectGatewayAssociationResultSchema),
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
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal('OvertureService.DeleteDirectConnectGatewayAssociation'),
      }),
    ),
    validator('json', DeleteDirectConnectGatewayAssociationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
