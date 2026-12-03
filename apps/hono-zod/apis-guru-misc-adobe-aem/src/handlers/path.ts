import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const pathHandler = new Hono()
  .post(
    '/:path/',
    sValidator('param', z.object({ path: z.string() })),
    sValidator('query', z.object({ 'jcr:primaryType': z.string(), ':name': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:path/:name',
    sValidator('param', z.object({ path: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:path/:name',
    sValidator('param', z.object({ path: z.string(), name: z.string() })),
    sValidator(
      'query',
      z.object({
        ':operation': z.string().exactOptional(),
        deleteAuthorizable: z.string().exactOptional(),
      }),
    ),
    sValidator('form', z.object({ file: z.file().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:path/:name',
    sValidator('param', z.object({ path: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:path/:name.rw.html',
    sValidator('param', z.object({ path: z.string(), name: z.string() })),
    sValidator('query', z.object({ addMembers: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
