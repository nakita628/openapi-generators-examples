import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DirectConnectServerExceptionSchema,
  DirectConnectClientExceptionSchema,
  CreateDirectConnectGatewayAssociationProposalResultSchema,
  CreateDirectConnectGatewayAssociationProposalRequestSchema,
} from '../components'

export const xAmzTargetOvertureServiceCreateDirectConnectGatewayAssociationProposalHandler =
  new Hono().post(
    '/#X-Amz-Target=OvertureService.CreateDirectConnectGatewayAssociationProposal',
    describeRoute({
      operationId: 'CreateDirectConnectGatewayAssociationProposal',
      description:
        '<p>Creates a proposal to associate the specified virtual private gateway or transit gateway with the specified Direct Connect gateway.</p> <p>You can associate a Direct Connect gateway and virtual private gateway or transit gateway that is owned by any Amazon Web Services account. </p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(CreateDirectConnectGatewayAssociationProposalResultSchema),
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
        'x-amz-target': "'OvertureService.CreateDirectConnectGatewayAssociationProposal'",
      }),
    ),
    validator('json', CreateDirectConnectGatewayAssociationProposalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
