import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { StartWorkspacesResultSchema, StartWorkspacesRequestSchema } from '../components'

export const xAmzTargetWorkspacesServiceStartWorkspacesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.StartWorkspaces',
  describeRoute({
    operationId: 'StartWorkspaces',
    description:
      '<p>Starts the specified WorkSpaces.</p> <p>You cannot start a WorkSpace unless it has a running mode of <code>AutoStop</code> and a state of <code>STOPPED</code>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StartWorkspacesResultSchema) } },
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
      'x-amz-target': v.literal('WorkspacesService.StartWorkspaces'),
    }),
  ),
  validator('json', StartWorkspacesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
