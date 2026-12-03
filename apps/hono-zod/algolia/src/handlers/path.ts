import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const pathHandler = new Hono()
  .get(
    '/:path',
    sValidator('param', z.object({ path: z.string().meta({ examples: ['/keys'] }) })),
    sValidator('query', z.object({ parameters: z.any().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:path',
    sValidator('param', z.object({ path: z.string().meta({ examples: ['/keys'] }) })),
    sValidator('query', z.object({ parameters: z.any().exactOptional() })),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:path',
    sValidator('param', z.object({ path: z.string().meta({ examples: ['/keys'] }) })),
    sValidator('query', z.object({ parameters: z.any().exactOptional() })),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:path',
    sValidator('param', z.object({ path: z.string().meta({ examples: ['/keys'] }) })),
    sValidator('query', z.object({ parameters: z.any().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
