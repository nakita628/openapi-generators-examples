import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DirectConnectServerExceptionSchema,
  DirectConnectClientExceptionSchema,
  DescribeDirectConnectGatewaysResultSchema,
  DescribeDirectConnectGatewaysRequestSchema,
} from '../components'

export const xAmzTargetOvertureServiceDescribeDirectConnectGatewaysHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.DescribeDirectConnectGateways',
  describeRoute({
    operationId: 'DescribeDirectConnectGateways',
    description:
      'Lists all your Direct Connect gateways or only the specified Direct Connect gateway. Deleted Direct Connect gateways are not returned.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeDirectConnectGatewaysResultSchema) },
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
      'x-amz-target': z.literal('OvertureService.DescribeDirectConnectGateways'),
    }),
  ),
  validator('json', DescribeDirectConnectGatewaysRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
