import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ModifyClientPropertiesRequestSchema } from '../components'

export const xAmzTargetWorkspacesServiceModifyClientPropertiesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.ModifyClientProperties',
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
      'x-amz-target': z.literal('WorkspacesService.ModifyClientProperties'),
    }),
  ),
  sValidator('json', ModifyClientPropertiesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
