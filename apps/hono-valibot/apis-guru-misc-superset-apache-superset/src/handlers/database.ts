import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  DatabaseRestApiPostSchema,
  DatabaseRestApiPutSchema,
  DatabaseTestConnectionSchemaSchema,
  DatabaseValidateParametersSchemaSchema,
} from '../components'

export const databaseHandler = new Hono()
  .get('/database/', (c) => { throw new Error('Not implemented') })
  .post('/database/', sValidator('json', DatabaseRestApiPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/database/_info', (c) => { throw new Error('Not implemented') })
  .get('/database/available/', (c) => { throw new Error('Not implemented') })
  .get('/database/export/', (c) => { throw new Error('Not implemented') })
  .post(
    '/database/import/',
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
  .post(
    '/database/test_connection',
    sValidator('json', DatabaseTestConnectionSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/database/validate_parameters',
    sValidator('json', DatabaseValidateParametersSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/database/:pk',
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
    '/database/:pk',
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
    sValidator('json', DatabaseRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/database/:pk',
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
    '/database/:pk/function_names/',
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
    '/database/:pk/related_objects/',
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
    '/database/:pk/schemas/',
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
    '/database/:pk/select_star/:table_name/',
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
        table_name: v.string(),
      }),
    ),
    sValidator('query', v.object({ schema_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/database/:pk/select_star/:table_name/:schema_name/',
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
        table_name: v.string(),
        schema_name: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/database/:pk/table/:table_name/:schema_name/',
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
        table_name: v.string(),
        schema_name: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
