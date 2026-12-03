import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const packagesHandler = new Hono()
  .get('/Packages', (c) => { throw new Error('Not implemented') })
  .get(
    '/Packages/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('query', z.object({ assemblyGuid: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Packages/Installed/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        assemblyGuid: z.uuid().exactOptional(),
        version: z.string().exactOptional(),
        repositoryUrl: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Packages/Installing/:packageId',
    sValidator('param', z.object({ packageId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
