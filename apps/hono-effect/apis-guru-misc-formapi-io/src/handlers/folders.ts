import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const foldersHandler = new Hono()
  .get(
    '/folders/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ parent_folder_id: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/folders/',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.Struct({
            name: Schema.String,
            parent_folder_id: Schema.optionalKey(Schema.String),
          }),
        }).annotate({ jsonSchemaExamples: [{ folder: { name: 'Folder 3' } }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/folders/:folder_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ folder_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/folders/:folder_id/move',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ folder_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ parent_folder_id: Schema.optionalKey(Schema.String) }).annotate({
          jsonSchemaExamples: [{ parent_folder_id: 'fld_000000000000000002' }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/folders/:folder_id/rename',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ folder_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String }).annotate({
          jsonSchemaExamples: [{ name: 'Folder 3' }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
