import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { OoxmlDTOSchema } from '../components'

export const slidesHandler = new Hono()
  .get('/Slides/ChildObjects/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/Slides/ColorMaps/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/Slides/Details/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/Slides/GraphicTypes', (c) => { throw new Error('Not implemented') })
  .get(
    '/Slides/GraphicTypes/TypeId/:type_id',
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
    '/Slides/GraphicTypes/:id',
    sValidator('param', z.object({ id: z.uuid().meta({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Slides/Graphics/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/Slides/GroupElementTypes', (c) => { throw new Error('Not implemented') })
  .get(
    '/Slides/GroupElementTypes/TypeId/:type_id',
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
    '/Slides/GroupElementTypes/:id',
    sValidator('param', z.object({ id: z.uuid().meta({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Slides/GroupElements/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/Slides/OpenOfficeXml/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ updated: z.stringbool().default(true).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Slides/OpenOfficeXml/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', OoxmlDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Slides/SlideMasters/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/Slides/Svg/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ use_cache: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Slides/:id',
    sValidator(
      'param',
      z.object({ id: z.uuid().meta({ description: 'An Id of the respository DTO elemennt' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
