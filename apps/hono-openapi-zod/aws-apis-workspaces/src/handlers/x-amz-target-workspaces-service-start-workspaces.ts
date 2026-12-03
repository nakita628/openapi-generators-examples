import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('WorkspacesService.StartWorkspaces'),
    }),
  ),
  validator('json', StartWorkspacesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
