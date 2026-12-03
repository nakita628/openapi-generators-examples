import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const importHandler = new Hono().post(
  '/import/images',
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        archive_file: Schema.instanceOf(File).annotate({
          description: 'anchore image tar archive.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
