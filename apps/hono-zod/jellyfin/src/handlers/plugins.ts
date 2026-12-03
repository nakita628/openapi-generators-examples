import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const pluginsHandler = new Hono()
  .get('/Plugins', (c) => { throw new Error('Not implemented') })
  .delete('/Plugins/:pluginId', sValidator('param', z.object({ pluginId: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/Plugins/:pluginId/:version',
    sValidator('param', z.object({ pluginId: z.uuid(), version: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Plugins/:pluginId/:version/Disable',
    sValidator('param', z.object({ pluginId: z.uuid(), version: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Plugins/:pluginId/:version/Enable',
    sValidator('param', z.object({ pluginId: z.uuid(), version: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Plugins/:pluginId/:version/Image',
    sValidator('param', z.object({ pluginId: z.uuid(), version: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Plugins/:pluginId/Configuration',
    sValidator('param', z.object({ pluginId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Plugins/:pluginId/Configuration',
    sValidator('param', z.object({ pluginId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Plugins/:pluginId/Manifest',
    sValidator('param', z.object({ pluginId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
