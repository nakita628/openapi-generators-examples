import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const packagesHandler = new Hono()
  .get('/Packages', (c) => { throw new Error('Not implemented') })
  .post(
    '/Packages/Installed/:name',
    sValidator('param', z.object({ name: z.string().meta({ description: 'Package name.' }) })),
    sValidator(
      'query',
      z.object({
        assemblyGuid: z
          .uuid()
          .nullable()
          .meta({ description: 'GUID of the associated assembly.' })
          .exactOptional(),
        version: z
          .string()
          .nullable()
          .meta({ description: 'Optional version. Defaults to latest version.' })
          .exactOptional(),
        repositoryUrl: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Specify the repository to install from.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Packages/Installing/:packageId',
    sValidator(
      'param',
      z.object({ packageId: z.uuid().meta({ description: 'Installation Id.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Packages/:name',
    sValidator(
      'param',
      z.object({ name: z.string().meta({ description: 'The name of the package.' }) }),
    ),
    sValidator(
      'query',
      z.object({
        assemblyGuid: z
          .uuid()
          .nullable()
          .meta({ description: 'The GUID of the associated assembly.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
