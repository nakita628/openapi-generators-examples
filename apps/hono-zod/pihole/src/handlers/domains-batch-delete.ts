import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const domainsBatchDeleteHandler = new Hono().post(
  '/domains:batchDelete',
  sValidator(
    'json',
    z.array(
      z.object({
        item: z.string().meta({ description: 'Domain to delete', examples: ['example.com'] }),
        type: z
          .enum(['allow', 'deny'])
          .meta({ description: 'Type of domain to delete', examples: ['allow'] }),
        kind: z
          .enum(['exact', 'regex'])
          .meta({ description: 'Kind of domain to delete', examples: ['exact'] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
