import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  DeletescorebyfieldRequestSchema,
  PutscorebyfieldRequestSchema,
  PutscoresRequestSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/dataentities',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:acronym',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:acronym/documents',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/dataentities/:acronym/documents',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/dataentities/:acronym/documents',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:acronym/documents/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}')),
          ),
          id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{id}}'))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:acronym/documents/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}')),
          ),
          id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{id}}'))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/dataentities/:acronym/documents/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}')),
          ),
          id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{id}}'))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/dataentities/:acronym/documents/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}')),
          ),
          id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{id}}'))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/dataentities/:acronym/documents/:id/clusters',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}')),
          ),
          id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{id}}'))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:acronym/documents/:id/score',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}')),
          ),
          id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{id}}'))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(PutscoresRequestSchema).annotate({ description: '' })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:acronym/documents/:id/score/:field-name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}')),
          ),
          id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{id}}'))),
          'field-name': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{field-name}}')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PutscorebyfieldRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/dataentities/:acronym/documents/:id/score/:field-name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}')),
          ),
          id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{id}}'))),
          'field-name': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{field-name}}')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DeletescorebyfieldRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:acronym/documents/:id/versions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}')),
          ),
          id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{id}}'))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:acronym/documents/:id/versions/:versionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}')),
          ),
          id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{id}}'))),
          versionId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{versionId}}')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:acronym/documents/:id/versions/:versionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}')),
          ),
          id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{id}}'))),
          versionId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{versionId}}')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/dataentities/:acronym/documents/:id/:field/attachments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}')),
          ),
          id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{id}}'))),
          field: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{field}}'))),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.instanceOf(File).annotate({ description: 'File to be uploaded' }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:acronym/documents/:id/:field/attachments/:file-name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}')),
          ),
          id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{id}}'))),
          field: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{field}}'))),
          'file-name': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{file-name}}')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:acronym/scroll',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:acronym/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}')),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('email,firstName,document')),
          ),
          _where: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('firstName is not null')),
          ),
          _schema: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{schema}}'))),
          _keyword: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('String to search')),
          ),
          _sort: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('firstName ASC')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
          ),
          'rest-range': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('resources=0-10')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
