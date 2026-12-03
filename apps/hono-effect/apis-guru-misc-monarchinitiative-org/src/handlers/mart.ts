import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const martHandler = new Hono()
  .get(
    '/mart/case/:object_category/:taxon',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ taxon: Schema.String, object_category: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slim: Schema.optionalKey(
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
  .get(
    '/mart/disease/:object_category/:taxon',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ taxon: Schema.String, object_category: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slim: Schema.optionalKey(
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
  .get(
    '/mart/gene/:object_category/:taxon',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ taxon: Schema.String, object_category: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slim: Schema.optionalKey(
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
  .get(
    '/mart/ortholog/:taxon1/:taxon2',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ taxon2: Schema.String, taxon1: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mart/paralog/:taxon1/:taxon2',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ taxon2: Schema.String, taxon1: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
