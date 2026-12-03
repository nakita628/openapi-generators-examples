import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { OoxmlDTOSchema } from '../components'

export const themesHandler = new Hono()
  .get('/Themes/BackgroundFills/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/Themes/ChildObjects/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/Themes/Colors/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/Themes/CustomColors/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/Themes/Details/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/Themes/EffectMap/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/Themes/Fills/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/Themes/Fonts/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/Themes/Intensity', (c) => { throw new Error('Not implemented') })
  .get(
    '/Themes/Intensity/TypeId/:type_id',
    sValidator(
      'param',
      z.object({
        type_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Themes/Intensity/:id',
    sValidator('param', z.object({ id: z.uuid().meta({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Themes/LineMap/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/Themes/OpenOfficeXml/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ updated: z.stringbool().default(true).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Themes/OpenOfficeXml/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', OoxmlDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Themes/Svg/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ use_cache: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Themes/:id',
    sValidator(
      'param',
      z.object({ id: z.uuid().meta({ description: 'An Id of the respository DTO elemennt' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
