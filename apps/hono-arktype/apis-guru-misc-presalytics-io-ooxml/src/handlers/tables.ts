import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { OoxmlDTOSchema, TableTableDataDTOSchema } from '../components'

export const tablesHandler = new Hono()
  .get('/Tables/Borders/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get('/Tables/Cells/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get('/Tables/ChildObjects/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get('/Tables/Columns/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get('/Tables/Details/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/Tables/OpenOfficeXml/:id',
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
    '/Tables/OpenOfficeXml/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', OoxmlDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Tables/Rows/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/Tables/Svg/:id',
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
    '/Tables/TableUpdate/:id',
    sValidator('param', type({ id: type('string.uuid').describe('') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Tables/TableUpdate/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TableTableDataDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Tables/:id',
    sValidator(
      'param',
      type({ id: type('string.uuid').describe('An Id of the respository DTO elemennt') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
