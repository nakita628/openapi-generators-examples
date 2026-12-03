import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidGatewayRequestExceptionSchema,
  InternalServerErrorSchema,
  SetLocalConsolePasswordOutputSchema,
  SetLocalConsolePasswordInputSchema,
} from '../components'

export const xAmzTargetStorageGateway20130630SetLocalConsolePasswordHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.SetLocalConsolePassword',
  describeRoute({
    operationId: 'SetLocalConsolePassword',
    description:
      "Sets the password for your VM local console. When you log in to the local console for the first time, you log in to the VM with the default credentials. We recommend that you set a new password. You don't need to know the default password to set a new password.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(SetLocalConsolePasswordOutputSchema) } },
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
      'x-amz-target': "'StorageGateway_20130630.SetLocalConsolePassword'",
    }),
  ),
  validator('json', SetLocalConsolePasswordInputSchema),
  (c) => { throw new Error('Not implemented') },
)
