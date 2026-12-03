import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { SearchDataSchema } from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/delete_pic',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_search: Schema.optionalKey(Schema.String),
          id_pic: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/info', (c) => { throw new Error('Not implemented') })
  .post('/api/search', sValidator('json', Schema.toStandardSchemaV1(SearchDataSchema)), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/upload_pic',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_search: Schema.optionalKey(Schema.String),
          images: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.instanceOf(File))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
