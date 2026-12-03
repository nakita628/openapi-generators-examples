import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AcceptDirectConnectGatewayAssociationProposalResultSchema,
  AcceptDirectConnectGatewayAssociationProposalRequestSchema,
  DirectConnectServerExceptionSchema,
  DirectConnectClientExceptionSchema,
} from '../components'

export const xAmzTargetOvertureServiceAcceptDirectConnectGatewayAssociationProposalHandler =
  new Hono().post(
    '/#X-Amz-Target=OvertureService.AcceptDirectConnectGatewayAssociationProposal',
    describeRoute({
      operationId: 'AcceptDirectConnectGatewayAssociationProposal',
      description:
        'Accepts a proposal request to attach a virtual private gateway or transit gateway to a Direct Connect gateway.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(AcceptDirectConnectGatewayAssociationProposalResultSchema),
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
        'x-amz-target': "'OvertureService.AcceptDirectConnectGatewayAssociationProposal'",
      }),
    ),
    validator('json', AcceptDirectConnectGatewayAssociationProposalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
