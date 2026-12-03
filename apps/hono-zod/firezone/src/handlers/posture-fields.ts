import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const postureFieldsHandler = new Hono().get(
  '/posture_fields',
  sValidator(
    'query',
    z.object({
      provider: z
        .enum(['firezone', 'intune', 'iru', 'defender', 'santa', 'sentinelone', 'sophos'])
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
