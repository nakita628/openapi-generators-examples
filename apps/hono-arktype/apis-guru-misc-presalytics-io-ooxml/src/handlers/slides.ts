import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { OoxmlDTOSchema } from '../components'

export const slidesHandler = new Hono()
  .get('/Slides/ChildObjects/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get('/Slides/ColorMaps/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get('/Slides/Details/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get('/Slides/GraphicTypes', (c) => { throw new Error('Not implemented') })
  .get(
    '/Slides/GraphicTypes/TypeId/:type_id',
    sValidator(
      'param',
      type({
        type_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Slides/GraphicTypes/:id',
    sValidator('param', type({ id: type('string.uuid').describe('') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Slides/Graphics/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get('/Slides/GroupElementTypes', (c) => { throw new Error('Not implemented') })
  .get(
    '/Slides/GroupElementTypes/TypeId/:type_id',
    sValidator(
      'param',
      type({
        type_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Slides/GroupElementTypes/:id',
    sValidator('param', type({ id: type('string.uuid').describe('') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Slides/GroupElements/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/Slides/OpenOfficeXml/:id',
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
    '/Slides/OpenOfficeXml/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', OoxmlDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Slides/SlideMasters/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/Slides/Svg/:id',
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
    '/Slides/:id',
    sValidator(
      'param',
      type({ id: type('string.uuid').describe('An Id of the respository DTO elemennt') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
