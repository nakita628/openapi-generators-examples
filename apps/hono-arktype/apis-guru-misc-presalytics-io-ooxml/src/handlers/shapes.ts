import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { OoxmlDTOSchema } from '../components'

export const shapesHandler = new Hono()
  .get('/Shapes/ChildObjects/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get('/Shapes/Details/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/Shapes/OpenOfficeXml/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'updated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Shapes/OpenOfficeXml/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', OoxmlDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shapes/Svg/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'use_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shapes/:id',
    sValidator(
      'param',
      type({ id: type('string.uuid').describe('An Id of the respository DTO elemennt') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
