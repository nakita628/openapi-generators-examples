import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { OoxmlDTOSchema } from '../components'

export const connectionShapesHandler = new Hono()
  .get(
    '/ConnectionShapes/ChildObjects/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ConnectionShapes/Details/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/ConnectionShapes/OpenOfficeXml/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ updated: z.stringbool().default(true).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ConnectionShapes/OpenOfficeXml/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', OoxmlDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ConnectionShapes/Svg/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ use_cache: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ConnectionShapes/:id',
    sValidator(
      'param',
      z.object({ id: z.uuid().meta({ description: 'An Id of the respository DTO elemennt' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
