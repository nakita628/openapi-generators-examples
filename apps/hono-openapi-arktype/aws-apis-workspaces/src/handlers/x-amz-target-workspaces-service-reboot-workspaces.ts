import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  OperationNotSupportedExceptionSchema,
  RebootWorkspacesResultSchema,
  RebootWorkspacesRequestSchema,
} from '../components'

export const xAmzTargetWorkspacesServiceRebootWorkspacesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.RebootWorkspaces',
  describeRoute({
    operationId: 'RebootWorkspaces',
    description:
      '<p>Reboots the specified WorkSpaces.</p> <p>You cannot reboot a WorkSpace unless its state is <code>AVAILABLE</code> or <code>UNHEALTHY</code>.</p> <p>This operation is asynchronous and returns before the WorkSpaces have rebooted.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(RebootWorkspacesResultSchema) } },
      },
      '480': {
        description: 'OperationNotSupportedException',
        content: { 'application/json': { schema: resolver(OperationNotSupportedExceptionSchema) } },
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
      'x-amz-target': "'WorkspacesService.RebootWorkspaces'",
    }),
  ),
  validator('json', RebootWorkspacesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
