import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DirectConnectServerExceptionSchema,
  DirectConnectClientExceptionSchema,
  DescribeDirectConnectGatewayAssociationProposalsResultSchema,
  DescribeDirectConnectGatewayAssociationProposalsRequestSchema,
} from '../components'

export const xAmzTargetOvertureServiceDescribeDirectConnectGatewayAssociationProposalsHandler =
  new Hono().post(
    '/#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAssociationProposals',
    describeRoute({
      operationId: 'DescribeDirectConnectGatewayAssociationProposals',
      description:
        'Describes one or more association proposals for connection between a virtual private gateway or transit gateway and a Direct Connect gateway. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DescribeDirectConnectGatewayAssociationProposalsResultSchema),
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
        'x-amz-target': z.literal(
          'OvertureService.DescribeDirectConnectGatewayAssociationProposals',
        ),
      }),
    ),
    validator('json', DescribeDirectConnectGatewayAssociationProposalsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
