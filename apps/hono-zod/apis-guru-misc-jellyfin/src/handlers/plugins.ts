import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PluginSecurityInfoSchema } from '../components'

export const pluginsHandler = new Hono()
  .get('/Plugins', (c) => { throw new Error('Not implemented') })
  .post('/Plugins/SecurityInfo', sValidator('json', PluginSecurityInfoSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/Plugins/:pluginId',
    sValidator('param', z.object({ pluginId: z.uuid().meta({ description: 'Plugin id.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Plugins/:pluginId/Configuration',
    sValidator('param', z.object({ pluginId: z.uuid().meta({ description: 'Plugin id.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Plugins/:pluginId/Configuration',
    sValidator('param', z.object({ pluginId: z.uuid().meta({ description: 'Plugin id.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Plugins/:pluginId/Manifest',
    sValidator('param', z.object({ pluginId: z.uuid().meta({ description: 'Plugin id.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Plugins/:pluginId/:version',
    sValidator(
      'param',
      z.object({
        pluginId: z.uuid().meta({ description: 'Plugin id.' }),
        version: z.strictObject({
          Build: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ readOnly: true })
            .exactOptional(),
          Major: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ readOnly: true })
            .exactOptional(),
          MajorRevision: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ readOnly: true })
            .exactOptional(),
          Minor: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ readOnly: true })
            .exactOptional(),
          MinorRevision: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ readOnly: true })
            .exactOptional(),
          Revision: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ readOnly: true })
            .exactOptional(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Plugins/:pluginId/:version/Disable',
    sValidator(
      'param',
      z.object({
        pluginId: z.uuid().meta({ description: 'Plugin id.' }),
        version: z.strictObject({
          Build: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ readOnly: true })
            .exactOptional(),
          Major: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ readOnly: true })
            .exactOptional(),
          MajorRevision: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ readOnly: true })
            .exactOptional(),
          Minor: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ readOnly: true })
            .exactOptional(),
          MinorRevision: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ readOnly: true })
            .exactOptional(),
          Revision: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ readOnly: true })
            .exactOptional(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Plugins/:pluginId/:version/Enable',
    sValidator(
      'param',
      z.object({
        pluginId: z.uuid().meta({ description: 'Plugin id.' }),
        version: z.strictObject({
          Build: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ readOnly: true })
            .exactOptional(),
          Major: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ readOnly: true })
            .exactOptional(),
          MajorRevision: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ readOnly: true })
            .exactOptional(),
          Minor: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ readOnly: true })
            .exactOptional(),
          MinorRevision: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ readOnly: true })
            .exactOptional(),
          Revision: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ readOnly: true })
            .exactOptional(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Plugins/:pluginId/:version/Image',
    sValidator(
      'param',
      z.object({
        pluginId: z.uuid().meta({ description: 'Plugin id.' }),
        version: z.strictObject({
          Build: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ readOnly: true })
            .exactOptional(),
          Major: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ readOnly: true })
            .exactOptional(),
          MajorRevision: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ readOnly: true })
            .exactOptional(),
          Minor: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ readOnly: true })
            .exactOptional(),
          MinorRevision: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ readOnly: true })
            .exactOptional(),
          Revision: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ readOnly: true })
            .exactOptional(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
