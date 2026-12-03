import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const metroAreaNetworksHandler = new Hono()
  .get(
    '/metro-area-networks',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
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
            ).annotate({ jsonSchemaExamples: ['id1,id2,id3'] }),
          ),
          name: Schema.optionalKey(Schema.String),
          metro_area: Schema.optionalKey(Schema.String),
          service_provider: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metro-area-networks/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
