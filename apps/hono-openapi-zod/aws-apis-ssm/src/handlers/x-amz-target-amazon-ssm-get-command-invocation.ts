import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerErrorSchema,
  InvalidCommandIdSchema,
  InvalidInstanceIdSchema,
  GetCommandInvocationResultSchema,
  GetCommandInvocationRequestSchema,
  InvalidPluginNameSchema,
  InvocationDoesNotExistSchema,
} from '../components'

export const xAmzTargetAmazonSsmGetCommandInvocationHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetCommandInvocation',
  describeRoute({
    operationId: 'GetCommandInvocation',
    description:
      '<p>Returns detailed information about command execution for an invocation or plugin.</p> <p> <code>GetCommandInvocation</code> only gives the execution status of a plugin in a document. To get the command execution status on a specific managed node, use <a>ListCommandInvocations</a>. To get the command execution status across managed nodes, use <a>ListCommands</a>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetCommandInvocationResultSchema) } },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'InvalidCommandId',
        content: { 'application/json': { schema: resolver(InvalidCommandIdSchema) } },
      },
      '482': {
        description: 'InvalidInstanceId',
        content: { 'application/json': { schema: resolver(InvalidInstanceIdSchema) } },
      },
      '483': {
        description: 'InvalidPluginName',
        content: { 'application/json': { schema: resolver(InvalidPluginNameSchema) } },
      },
      '484': {
        description: 'InvocationDoesNotExist',
        content: { 'application/json': { schema: resolver(InvocationDoesNotExistSchema) } },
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
      'x-amz-target': z.literal('AmazonSSM.GetCommandInvocation'),
    }),
  ),
  validator('json', GetCommandInvocationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
