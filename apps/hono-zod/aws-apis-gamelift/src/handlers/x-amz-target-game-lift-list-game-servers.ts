import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ListGameServersInputSchema } from '../components'

export const xAmzTargetGameLiftListGameServersHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.ListGameServers',
  sValidator(
    'query',
    z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('GameLift.ListGameServers'),
    }),
  ),
  sValidator('json', ListGameServersInputSchema),
  (c) => { throw new Error('Not implemented') },
)
