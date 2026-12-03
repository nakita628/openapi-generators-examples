import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.SetSMBGuestPassword'",
    }),
  ),
  validator('json', SetSMBGuestPasswordInputSchema),
  (c) => { throw new Error('Not implemented') },
)
