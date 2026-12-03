import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DirectConnectServerExceptionSchema,
  DirectConnectClientExceptionSchema,
  ConfirmTransitVirtualInterfaceResponseSchema,
  ConfirmTransitVirtualInterfaceRequestSchema,
} from '../components'

export const xAmzTargetOvertureServiceConfirmTransitVirtualInterfaceHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.ConfirmTransitVirtualInterface',
  describeRoute({
    operationId: 'ConfirmTransitVirtualInterface',
    description:
      '<p>Accepts ownership of a transit virtual interface created by another Amazon Web Services account.</p> <p> After the owner of the transit virtual interface makes this call, the specified transit virtual interface is created and made available to handle traffic.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ConfirmTransitVirtualInterfaceResponseSchema) },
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
      'x-amz-target': "'OvertureService.ConfirmTransitVirtualInterface'",
    }),
  ),
  validator('json', ConfirmTransitVirtualInterfaceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
