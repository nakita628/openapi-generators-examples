import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ChartChartDataDTOSchema, OoxmlDTOSchema } from '../components'

export const chartsHandler = new Hono()
  .get('/Charts/Axes/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get('/Charts/AxisDataTypes', (c) => { throw new Error('Not implemented') })
  .get(
    '/Charts/AxisDataTypes/TypeId/:type_id',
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
    '/Charts/AxisDataTypes/:id',
    sValidator('param', type({ id: type('string.uuid').describe('') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Charts/ChartData/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/Charts/ChartUpdate/:id',
    sValidator('param', type({ id: type('string.uuid').describe('') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Charts/ChartUpdate/:id',
    sValidator('param', type({ id: type('string.uuid').describe('The Chart Id') })),
    sValidator('json', ChartChartDataDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Charts/ChildObjects/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get('/Charts/ColumnCollections/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get('/Charts/Columns/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get('/Charts/DataPoints/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get('/Charts/Details/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/Charts/OpenOfficeXml/:id',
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
    '/Charts/OpenOfficeXml/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', OoxmlDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Charts/PlotType', (c) => { throw new Error('Not implemented') })
  .get(
    '/Charts/PlotType/TypeId/:type_id',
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
    '/Charts/PlotType/:id',
    sValidator('param', type({ id: type('string.uuid').describe('') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Charts/RowCol', (c) => { throw new Error('Not implemented') })
  .get(
    '/Charts/RowCol/TypeId/:type_id',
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
    '/Charts/RowCol/:id',
    sValidator('param', type({ id: type('string.uuid').describe('') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Charts/RowCollections/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get('/Charts/RowNameFormatTypes', (c) => { throw new Error('Not implemented') })
  .get(
    '/Charts/RowNameFormatTypes/TypeId/:type_id',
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
    '/Charts/RowNameFormatTypes/:id',
    sValidator('param', type({ id: type('string.uuid').describe('') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Charts/Rows/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/Charts/Svg/:id',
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
    '/Charts/:id',
    sValidator(
      'param',
      type({ id: type('string.uuid').describe('An Id of the respository DTO elemennt') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
