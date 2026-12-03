import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-target': z.literal('OvertureService.AcceptDirectConnectGatewayAssociationProposal'),
      }),
    ),
    validator('json', AcceptDirectConnectGatewayAssociationProposalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
