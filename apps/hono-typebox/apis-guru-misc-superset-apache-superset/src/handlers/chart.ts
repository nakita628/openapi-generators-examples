import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  ChartDataQueryContextSchemaSchema,
  ChartRestApiPostSchema,
  ChartRestApiPutSchema,
} from '../components'

export const chartHandler = new Hono()
  .get('/chart/', (c) => { throw new Error('Not implemented') })
  .post('/chart/', tbValidator('json', ChartRestApiPostSchema), (c) => { throw new Error('Not implemented') })
  .delete('/chart/', (c) => { throw new Error('Not implemented') })
  .get('/chart/_info', (c) => { throw new Error('Not implemented') })
  .post('/chart/data', tbValidator('json', ChartDataQueryContextSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/chart/data/:cache_key',
    tbValidator('param', Type.Object({ cache_key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/chart/export/', (c) => { throw new Error('Not implemented') })
  .get('/chart/favorite_status/', (c) => { throw new Error('Not implemented') })
  .post(
    '/chart/import/',
    tbValidator(
      'form',
      Type.Object({
        formData: Type.Optional(Type.String({ description: 'upload file (ZIP)' })),
        overwrite: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        passwords: Type.Optional(
          Type.String({ description: 'JSON map of passwords for each file' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chart/related/:column_name',
    tbValidator('param', Type.Object({ column_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chart/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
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
  .put(
    '/chart/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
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
    tbValidator('json', ChartRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chart/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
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
    '/chart/:pk/cache_screenshot/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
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
    '/chart/:pk/data/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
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
    tbValidator(
      'query',
      Type.Object({ format: Type.Optional(Type.String()), type: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chart/:pk/screenshot/:digest/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        digest: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chart/:pk/thumbnail/:digest/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        digest: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
