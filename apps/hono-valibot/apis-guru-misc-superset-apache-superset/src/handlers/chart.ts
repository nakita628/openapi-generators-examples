import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  ChartDataQueryContextSchemaSchema,
  ChartRestApiPostSchema,
  ChartRestApiPutSchema,
} from '../components'

export const chartHandler = new Hono()
  .get('/chart/', (c) => { throw new Error('Not implemented') })
  .post('/chart/', sValidator('json', ChartRestApiPostSchema), (c) => { throw new Error('Not implemented') })
  .delete('/chart/', (c) => { throw new Error('Not implemented') })
  .get('/chart/_info', (c) => { throw new Error('Not implemented') })
  .post('/chart/data', sValidator('json', ChartDataQueryContextSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/chart/data/:cache_key',
    sValidator('param', v.object({ cache_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/chart/export/', (c) => { throw new Error('Not implemented') })
  .get('/chart/favorite_status/', (c) => { throw new Error('Not implemented') })
  .post(
    '/chart/import/',
    sValidator(
      'form',
      v.partial(
        v.object({
          formData: v.pipe(v.file(), v.description('upload file (ZIP)')),
          overwrite: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('overwrite existing databases?'),
          ),
          passwords: v.pipe(v.string(), v.description('JSON map of passwords for each file')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chart/related/:column_name',
    sValidator('param', v.object({ column_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chart/:pk',
    sValidator(
      'param',
      v.object({
        pk: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/chart/:pk',
    sValidator(
      'param',
      v.object({
        pk: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', ChartRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chart/:pk',
    sValidator(
      'param',
      v.object({
        pk: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chart/:pk/cache_screenshot/',
    sValidator(
      'param',
      v.object({
        pk: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chart/:pk/data/',
    sValidator(
      'param',
      v.object({
        pk: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ format: v.string(), type: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chart/:pk/screenshot/:digest/',
    sValidator(
      'param',
      v.object({
        pk: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        digest: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chart/:pk/thumbnail/:digest/',
    sValidator(
      'param',
      v.object({
        pk: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        digest: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
