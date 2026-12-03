import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const filesHandler = new Hono()
  .get(
    '/files/:file_id/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/files/:file_id/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({
          jsonSchemaExamples: [
            { data: { attributes: { name: 'new file name.jpg' }, id: '{file_id}', type: 'files' } },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/versions/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/versions/:version_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ file_id: Schema.String, version_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
