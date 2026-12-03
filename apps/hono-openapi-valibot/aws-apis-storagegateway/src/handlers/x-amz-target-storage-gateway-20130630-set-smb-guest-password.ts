import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidGatewayRequestExceptionSchema,
  InternalServerErrorSchema,
  SetSMBGuestPasswordOutputSchema,
  SetSMBGuestPasswordInputSchema,
} from '../components'

export const xAmzTargetStorageGateway20130630SetSmbGuestPasswordHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.SetSMBGuestPassword',
  describeRoute({
    operationId: 'SetSMBGuestPassword',
    description:
      'Sets the password for the guest user <code>smbguest</code>. The <code>smbguest</code> user is the user when the authentication method for the file share is set to <code>GuestAccess</code>. This operation only supported for S3 File Gateways',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(SetSMBGuestPasswordOutputSchema) } },
      },
      '480': {
        description: 'InvalidGatewayRequestException',
        content: { 'application/json': { schema: resolver(InvalidGatewayRequestExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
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
      'x-amz-target': v.literal('StorageGateway_20130630.SetSMBGuestPassword'),
    }),
  ),
  validator('json', SetSMBGuestPasswordInputSchema),
  (c) => { throw new Error('Not implemented') },
)
