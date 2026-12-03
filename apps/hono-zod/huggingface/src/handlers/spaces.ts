import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const spacesHandler = new Hono().get(
  '/spaces/:namespace/:repo/resolve/:rev/:path',
  sValidator(
    'param',
    z.object({
      namespace: z.string(),
      repo: z.string(),
      rev: z.string(),
      path: z.string().meta({ description: 'Wildcard path parameter' }),
    }),
  ),
  sValidator(
    'header',
    z.object({
      range: z
        .string()
        .meta({ description: 'The range in bytes of the file to download' })
        .exactOptional(),
      accept: z
        .literal('application/vnd.xet-fileinfo+json')
        .meta({
          description:
            'Returns json information about the XET file info - if the file is a xet file',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
