import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const pluginsHandler = new Hono()
  .get('/Plugins', (c) => { throw new Error('Not implemented') })
  .delete('/Plugins/:pluginId', sValidator('param', type({ pluginId: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/Plugins/:pluginId/:version',
    sValidator('param', type({ pluginId: 'string.uuid', version: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Plugins/:pluginId/:version/Disable',
    sValidator('param', type({ pluginId: 'string.uuid', version: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Plugins/:pluginId/:version/Enable',
    sValidator('param', type({ pluginId: 'string.uuid', version: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Plugins/:pluginId/:version/Image',
    sValidator('param', type({ pluginId: 'string.uuid', version: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Plugins/:pluginId/Configuration',
    sValidator('param', type({ pluginId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Plugins/:pluginId/Configuration',
    sValidator('param', type({ pluginId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Plugins/:pluginId/Manifest',
    sValidator('param', type({ pluginId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
