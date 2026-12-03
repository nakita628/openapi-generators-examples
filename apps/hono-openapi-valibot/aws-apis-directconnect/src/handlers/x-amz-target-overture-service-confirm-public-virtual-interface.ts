import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DirectConnectServerExceptionSchema,
  DirectConnectClientExceptionSchema,
  ConfirmPublicVirtualInterfaceResponseSchema,
  ConfirmPublicVirtualInterfaceRequestSchema,
} from '../components'

export const xAmzTargetOvertureServiceConfirmPublicVirtualInterfaceHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.ConfirmPublicVirtualInterface',
  describeRoute({
    operationId: 'ConfirmPublicVirtualInterface',
    description:
      '<p>Accepts ownership of a public virtual interface created by another Amazon Web Services account.</p> <p>After the virtual interface owner makes this call, the specified virtual interface is created and made available to handle traffic.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ConfirmPublicVirtualInterfaceResponseSchema) },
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
      'x-amz-target': v.literal('OvertureService.ConfirmPublicVirtualInterface'),
    }),
  ),
  validator('json', ConfirmPublicVirtualInterfaceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
