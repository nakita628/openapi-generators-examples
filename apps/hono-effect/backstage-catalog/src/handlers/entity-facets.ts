import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { JsonObjectSchema } from '../components'

export const entityFacetsHandler = new Hono()
  .get(
    '/entity-facets',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          facet: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          filter: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/entity-facets',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          facets: Schema.Array(Schema.String),
          query: Schema.optionalKey(JsonObjectSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
