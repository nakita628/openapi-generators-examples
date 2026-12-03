import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { OoxmlDTOSchema } from '../components'

export const shapesHandler = new Hono()
  .get('/Shapes/ChildObjects/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/Shapes/Details/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/Shapes/OpenOfficeXml/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ updated: z.stringbool().default(true).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Shapes/OpenOfficeXml/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', OoxmlDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shapes/Svg/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ use_cache: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shapes/:id',
    sValidator(
      'param',
      z.object({ id: z.uuid().meta({ description: 'An Id of the respository DTO elemennt' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
