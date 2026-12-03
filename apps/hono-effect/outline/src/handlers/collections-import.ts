import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import { PermissionSchema } from '../components'

export const collectionsImportHandler = new Hono().post(
  '/collections.import',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        attachmentId: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Identifier for the attachment that contains the file to import.',
        }),
        format: Schema.Literals(['outline-markdown', 'json'])
          .pipe(Schema.withDecodingDefault(Effect.succeed('outline-markdown')))
          .annotate({ description: 'The format of the file being imported.' }),
        permission: Schema.optionalKey(PermissionSchema),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
