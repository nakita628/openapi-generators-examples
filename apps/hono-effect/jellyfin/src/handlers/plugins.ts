import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const pluginsHandler = new Hono()
  .get('/Plugins', (c) => { throw new Error('Not implemented') })
  .delete(
    '/Plugins/:pluginId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pluginId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Plugins/:pluginId/:version',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ pluginId: Schema.String.check(Schema.isUUID()), version: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Plugins/:pluginId/:version/Disable',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ pluginId: Schema.String.check(Schema.isUUID()), version: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Plugins/:pluginId/:version/Enable',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ pluginId: Schema.String.check(Schema.isUUID()), version: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Plugins/:pluginId/:version/Image',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ pluginId: Schema.String.check(Schema.isUUID()), version: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Plugins/:pluginId/Configuration',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pluginId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Plugins/:pluginId/Configuration',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pluginId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Plugins/:pluginId/Manifest',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pluginId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
