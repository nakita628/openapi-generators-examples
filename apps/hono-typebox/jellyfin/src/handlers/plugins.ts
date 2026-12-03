import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const pluginsHandler = new Hono()
  .get('/Plugins', (c) => { throw new Error('Not implemented') })
  .delete(
    '/Plugins/:pluginId',
    tbValidator('param', Type.Object({ pluginId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Plugins/:pluginId/:version',
    tbValidator(
      'param',
      Type.Object({ pluginId: Type.String({ format: 'uuid' }), version: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Plugins/:pluginId/:version/Disable',
    tbValidator(
      'param',
      Type.Object({ pluginId: Type.String({ format: 'uuid' }), version: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Plugins/:pluginId/:version/Enable',
    tbValidator(
      'param',
      Type.Object({ pluginId: Type.String({ format: 'uuid' }), version: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Plugins/:pluginId/:version/Image',
    tbValidator(
      'param',
      Type.Object({ pluginId: Type.String({ format: 'uuid' }), version: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Plugins/:pluginId/Configuration',
    tbValidator('param', Type.Object({ pluginId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Plugins/:pluginId/Configuration',
    tbValidator('param', Type.Object({ pluginId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Plugins/:pluginId/Manifest',
    tbValidator('param', Type.Object({ pluginId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
