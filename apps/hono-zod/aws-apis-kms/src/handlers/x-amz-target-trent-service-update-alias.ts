import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UpdateAliasRequestSchema } from '../components'

export const xAmzTargetTrentServiceUpdateAliasHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.UpdateAlias',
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
      'x-amz-target': z.literal('TrentService.UpdateAlias'),
    }),
  ),
  sValidator('json', UpdateAliasRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
