import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  DocumentRequestSchema,
  PutindicesRequestSchema,
  SaveschemabynameRequestSchema,
  CreateUpdateAddressRequestsSchema,
  CreateUpdateProfileRequestsSchema,
} from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/dataentities/Address/documents',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _schema: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['schema'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateUpdateAddressRequestsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/dataentities/Address/documents/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            jsonSchemaExamples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'],
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/dataentities/Address/documents/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            jsonSchemaExamples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _schema: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['schema'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateUpdateAddressRequestsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/dataentities/Client/documents',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _schema: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['schema'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateUpdateProfileRequestsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/dataentities/Client/documents/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            jsonSchemaExamples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'],
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/dataentities/Client/documents/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            jsonSchemaExamples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _schema: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['schema'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateUpdateProfileRequestsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/dataentities/:dataEntityName/documents',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _schema: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['schema'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DocumentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/dataentities/:dataEntityName/documents',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _schema: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['schema'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DocumentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/documents/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
          id: Schema.String.annotate({
            jsonSchemaExamples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'],
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:dataEntityName/documents/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
          id: Schema.String.annotate({
            jsonSchemaExamples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _where: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['firstName is not null.'] }),
          ),
          _schema: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['schema'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DocumentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/dataentities/:dataEntityName/documents/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
          id: Schema.String.annotate({
            jsonSchemaExamples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'],
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/dataentities/:dataEntityName/documents/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
          id: Schema.String.annotate({
            jsonSchemaExamples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _where: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['firstName is not null.'] }),
          ),
          _schema: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['schema'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DocumentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/dataentities/:dataEntityName/documents/:id/clusters',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
          id: Schema.String.annotate({
            jsonSchemaExamples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'],
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.String.pipe(
          Schema.withDecodingDefault(
            Effect.succeed(
              '[\n    {\n        "name": "male",        \n        "rule": "gender=male"\n    },\n    {\n        "name": "complex",\n        "rule": "((gender=male AND percent=0.35) AND any is null) AND (name=*go*)"\n    },    \n    {\n        "name": "complex2",\n        "rule": "((gender=male AND percent=0.35) AND any is not null) OR (name=*go*)"\n    },\n    {\n        "name": "createdIn",\n        "rule": "createdIn between 2015-10-28 AND 2015-10-30"\n    }\n]',
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/documents/:id/versions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
          id: Schema.String.annotate({
            jsonSchemaExamples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          load: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('id,dataEntityId,isNewsletterOptIn,createdBy'),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/documents/:id/versions/:versionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
          id: Schema.String.annotate({
            jsonSchemaExamples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'],
          }),
          versionId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('123456789abc')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:dataEntityName/documents/:id/versions/:versionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
          id: Schema.String.annotate({
            jsonSchemaExamples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'],
          }),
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
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/indices',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:dataEntityName/indices',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PutindicesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/indices/:index_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
          index_name: Schema.String.annotate({ jsonSchemaExamples: ['{{index_name}}'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/dataentities/:dataEntityName/indices/:index_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
          index_name: Schema.String.annotate({ jsonSchemaExamples: ['{{index_name}}'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/schemas',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/schemas/:schemaName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
          schemaName: Schema.String.annotate({ jsonSchemaExamples: ['{{schema}}'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:dataEntityName/schemas/:schemaName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
          schemaName: Schema.String.annotate({ jsonSchemaExamples: ['{{schema}}'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SaveschemabynameRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/dataentities/:dataEntityName/schemas/:schemaName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
          schemaName: Schema.String.annotate({ jsonSchemaExamples: ['{{schema}}'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/scroll',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _token: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{tokenValueExample}')),
          ),
          _fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('email,firstName,document')),
          ),
          _where: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['firstName is not null.'] }),
          ),
          _schema: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['schema'] })),
          _keyword: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['String to search'] }),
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
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'rest-range': Schema.String.annotate({ jsonSchemaExamples: ['resources=0-10'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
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
          _where: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['firstName is not null.'] }),
          ),
          _schema: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['schema'] })),
          _keyword: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['String to search'] }),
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
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'rest-range': Schema.String.annotate({ jsonSchemaExamples: ['resources=0-10'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
