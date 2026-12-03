import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DirectConnectServerExceptionSchema,
  DirectConnectClientExceptionSchema,
  VirtualGatewaysSchema,
} from '../components'

export const xAmzTargetOvertureServiceDescribeVirtualGatewaysHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.DescribeVirtualGateways',
  describeRoute({
    operationId: 'DescribeVirtualGateways',
    description:
      '<p>Lists the virtual private gateways owned by the Amazon Web Services account.</p> <p>You can create one or more Direct Connect private virtual interfaces linked to a virtual private gateway.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(VirtualGatewaysSchema) } },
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
      'x-amz-target': v.literal('OvertureService.DescribeVirtualGateways'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
