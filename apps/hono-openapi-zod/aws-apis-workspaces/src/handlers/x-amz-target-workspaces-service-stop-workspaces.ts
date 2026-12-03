import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('WorkspacesService.StopWorkspaces'),
    }),
  ),
  validator('json', StopWorkspacesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
