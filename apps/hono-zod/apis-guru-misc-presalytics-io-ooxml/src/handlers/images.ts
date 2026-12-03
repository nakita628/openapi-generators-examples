import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { OoxmlDTOSchema } from '../components'

export const imagesHandler = new Hono()
  .get('/Images/ChildObjects/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/Images/Details/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/Images/GetImage/:Id',
    sValidator('param', z.object({ Id: z.uuid().meta({ description: 'The Image Id' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Images/OpenOfficeXml/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ updated: z.stringbool().default(true).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Images/OpenOfficeXml/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', OoxmlDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Images/Svg/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ use_cache: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Images/:id',
    sValidator(
      'param',
      z.object({ id: z.uuid().meta({ description: 'An Id of the respository DTO elemennt' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
