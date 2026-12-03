import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { StopWorkspacesResultSchema, StopWorkspacesRequestSchema } from '../components'

export const xAmzTargetWorkspacesServiceStopWorkspacesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.StopWorkspaces',
  describeRoute({
    operationId: 'StopWorkspaces',
    description:
      '<p> Stops the specified WorkSpaces.</p> <p>You cannot stop a WorkSpace unless it has a running mode of <code>AutoStop</code> and a state of <code>AVAILABLE</code>, <code>IMPAIRED</code>, <code>UNHEALTHY</code>, or <code>ERROR</code>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StopWorkspacesResultSchema) } },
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
      'x-amz-target': v.literal('WorkspacesService.StopWorkspaces'),
    }),
  ),
  validator('json', StopWorkspacesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
