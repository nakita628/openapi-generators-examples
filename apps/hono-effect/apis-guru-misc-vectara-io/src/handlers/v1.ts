import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  AdminCreateCorpusRequestSchema,
  AdminDeleteCorpusRequestSchema,
  AdminListCorporaRequestSchema,
  AdminResetCorpusRequestSchema,
  ServingBatchQueryRequestSchema,
  VectaraDeleteDocumentRequestSchema,
  VectaraIndexDocumentRequestSchema,
} from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/create-corpus',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'customer-id': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AdminCreateCorpusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/delete-corpus',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'customer-id': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AdminDeleteCorpusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/delete-doc',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'customer-id': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(VectaraDeleteDocumentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/index',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'customer-id': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(VectaraIndexDocumentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/list-corpora',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'customer-id': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AdminListCorporaRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/query',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'customer-id': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ServingBatchQueryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reset-corpus',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'customer-id': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AdminResetCorpusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/stream-query',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'customer-id': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ServingBatchQueryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/upload',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          c: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          o: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          d: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          doc_metadata: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A JSON string of any additional metadata you want attached to the file.',
            }),
          ),
          file: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description: 'The file to be indexed into Vectara.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
