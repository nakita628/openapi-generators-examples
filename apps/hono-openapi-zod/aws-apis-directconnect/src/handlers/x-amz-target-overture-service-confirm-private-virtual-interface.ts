import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DirectConnectServerExceptionSchema,
  DirectConnectClientExceptionSchema,
  ConfirmPrivateVirtualInterfaceResponseSchema,
  ConfirmPrivateVirtualInterfaceRequestSchema,
} from '../components'

export const xAmzTargetOvertureServiceConfirmPrivateVirtualInterfaceHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.ConfirmPrivateVirtualInterface',
  describeRoute({
    operationId: 'ConfirmPrivateVirtualInterface',
    description:
      '<p>Accepts ownership of a private virtual interface created by another Amazon Web Services account.</p> <p>After the virtual interface owner makes this call, the virtual interface is created and attached to the specified virtual private gateway or Direct Connect gateway, and is made available to handle traffic.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ConfirmPrivateVirtualInterfaceResponseSchema) },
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
      'x-amz-target': z.literal('OvertureService.ConfirmPrivateVirtualInterface'),
    }),
  ),
  validator('json', ConfirmPrivateVirtualInterfaceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
