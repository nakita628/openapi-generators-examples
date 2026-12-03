import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DirectConnectServerExceptionSchema,
  DirectConnectClientExceptionSchema,
  DeleteVirtualInterfaceResponseSchema,
  DeleteVirtualInterfaceRequestSchema,
} from '../components'

export const xAmzTargetOvertureServiceDeleteVirtualInterfaceHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.DeleteVirtualInterface',
  describeRoute({
    operationId: 'DeleteVirtualInterface',
    description: 'Deletes a virtual interface.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteVirtualInterfaceResponseSchema) } },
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
      'x-amz-target': v.literal('OvertureService.DeleteVirtualInterface'),
    }),
  ),
  validator('json', DeleteVirtualInterfaceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
