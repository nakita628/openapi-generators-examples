import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal('OvertureService.UpdateDirectConnectGatewayAssociation'),
      }),
    ),
    validator('json', UpdateDirectConnectGatewayAssociationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
