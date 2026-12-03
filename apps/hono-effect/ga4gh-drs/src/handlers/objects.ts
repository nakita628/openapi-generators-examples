import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const objectsHandler = new Hono()
  .get(
    '/objects/:object_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ object_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/objects/:object_id',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If false and the object_id refers to a bundle, then the ContentsObject array contains only those objects directly contained in the bundle. That is, if the bundle contains other bundles, those other bundles are not recursively included in the result.\nIf true and the object_id refers to a bundle, then the entire set of objects in the bundle is expanded. That is, if the bundle contains other bundles, then those other bundles are recursively expanded and included in the result. Recursion continues through the entire sub-tree of the bundle.\nIf the object_id refers to a blob, then the query parameter is ignored.',
              jsonSchemaExamples: [false],
            }),
          ),
          passports: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                jsonSchemaExamples: [
                  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJnYTRnaF9wYXNzcG9ydF92MSI6W119.JJ5rN0ktP0qwyZmIPpxmF_p7JsxAZH6L6brUxtad3CM',
                ],
              }),
            ).annotate({
              description:
                'the encoded JWT GA4GH Passport that contains embedded Visas.  The overall JWT is signed as are the individual Passport Visas.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/objects/:object_id', (c) => { throw new Error('Not implemented') })
  .post(
    '/objects',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(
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
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          passports: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                jsonSchemaExamples: [
                  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJnYTRnaF9wYXNzcG9ydF92MSI6W119.JJ5rN0ktP0qwyZmIPpxmF_p7JsxAZH6L6brUxtad3CM',
                ],
              }),
            ).annotate({
              description:
                'the encoded JWT GA4GH Passport that contains embedded Visas.  The overall JWT is signed as are the individual Passport Visas.',
            }),
          ),
          bulk_object_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'An array of ObjectIDs.' }),
          ),
        }).annotate({ description: 'The object that contains the DRS object IDs array' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/objects',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bulk_object_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'An array of ObjectIDs.' }),
          ),
        }).annotate({ description: 'The object that contains the DRS object IDs array' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/objects/:object_id/access/:access_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ access_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/objects/:object_id/access/:access_id',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          passports: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                jsonSchemaExamples: [
                  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJnYTRnaF9wYXNzcG9ydF92MSI6W119.JJ5rN0ktP0qwyZmIPpxmF_p7JsxAZH6L6brUxtad3CM',
                ],
              }),
            ).annotate({
              description:
                'the encoded JWT GA4GH Passport that contains embedded Visas.  The overall JWT is signed as are the individual Passport Visas.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/objects/access',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          passports: Schema.optionalKey(Schema.Array(Schema.String)),
          bulk_object_access_ids: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                bulk_object_id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'DRS object ID' }),
                ),
                bulk_access_ids: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({ description: 'DRS object access ID' }),
                ),
              }),
            ),
          ),
        }).annotate({ description: 'The object that contains object_id/access_id tuples' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
