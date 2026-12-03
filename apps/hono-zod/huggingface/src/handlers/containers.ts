import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const containersHandler = new Hono().get(
  '/containers/:namespace/:repo/resolve/:path',
  sValidator(
    'param',
    z.object({
      namespace: z.string(),
      repo: z.string(),
      path: z.string().meta({ description: 'Wildcard path parameter' }),
    }),
  ),
  sValidator(
    'query',
    z.object({
      noContentDisposition: z.string().exactOptional(),
      download: z.string().exactOptional(),
    }),
  ),
  sValidator(
    'header',
    z.object({
      accept: z
        .literal('application/vnd.xet-fileinfo+json')
        .meta({ description: 'Returns json information about the XET file info' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
