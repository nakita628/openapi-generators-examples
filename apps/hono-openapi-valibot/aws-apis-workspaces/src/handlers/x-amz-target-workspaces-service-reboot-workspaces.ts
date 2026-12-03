import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('WorkspacesService.RebootWorkspaces'),
    }),
  ),
  validator('json', RebootWorkspacesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
