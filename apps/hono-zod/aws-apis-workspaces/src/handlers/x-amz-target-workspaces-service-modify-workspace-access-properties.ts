import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ModifyWorkspaceAccessPropertiesRequestSchema } from '../components'

export const xAmzTargetWorkspacesServiceModifyWorkspaceAccessPropertiesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.ModifyWorkspaceAccessProperties',
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('WorkspacesService.ModifyWorkspaceAccessProperties'),
    }),
  ),
  sValidator('json', ModifyWorkspaceAccessPropertiesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
