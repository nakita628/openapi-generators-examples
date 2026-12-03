import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.StopWorkspaces'",
    }),
  ),
  validator('json', StopWorkspacesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
