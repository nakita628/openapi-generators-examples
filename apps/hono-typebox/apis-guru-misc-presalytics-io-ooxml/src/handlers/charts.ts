import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ChartChartDataDTOSchema, OoxmlDTOSchema } from '../components'

export const chartsHandler = new Hono()
  .get(
    '/Charts/Axes/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Charts/AxisDataTypes', (c) => { throw new Error('Not implemented') })
  .get(
    '/Charts/AxisDataTypes/TypeId/:type_id',
    tbValidator(
      'param',
      Type.Object({
        type_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Charts/AxisDataTypes/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid', description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Charts/ChartData/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Charts/ChartUpdate/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid', description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Charts/ChartUpdate/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ format: 'uuid', description: 'The Chart Id' }) }),
    ),
    tbValidator('json', ChartChartDataDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Charts/ChildObjects/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Charts/ColumnCollections/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Charts/Columns/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Charts/DataPoints/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Charts/Details/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Charts/OpenOfficeXml/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        updated: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Charts/OpenOfficeXml/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', OoxmlDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Charts/PlotType', (c) => { throw new Error('Not implemented') })
  .get(
    '/Charts/PlotType/TypeId/:type_id',
    tbValidator(
      'param',
      Type.Object({
        type_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Charts/PlotType/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid', description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Charts/RowCol', (c) => { throw new Error('Not implemented') })
  .get(
    '/Charts/RowCol/TypeId/:type_id',
    tbValidator(
      'param',
      Type.Object({
        type_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Charts/RowCol/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid', description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Charts/RowCollections/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Charts/RowNameFormatTypes', (c) => { throw new Error('Not implemented') })
  .get(
    '/Charts/RowNameFormatTypes/TypeId/:type_id',
    tbValidator(
      'param',
      Type.Object({
        type_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Charts/RowNameFormatTypes/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid', description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Charts/Rows/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Charts/Svg/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        use_cache: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Charts/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid', description: 'An Id of the respository DTO elemennt' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
