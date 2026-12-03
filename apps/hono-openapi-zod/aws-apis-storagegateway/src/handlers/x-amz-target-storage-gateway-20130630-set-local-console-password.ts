import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StorageGateway_20130630.SetLocalConsolePassword'),
    }),
  ),
  validator('json', SetLocalConsolePasswordInputSchema),
  (c) => { throw new Error('Not implemented') },
)
