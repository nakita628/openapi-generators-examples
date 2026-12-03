import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PermissionSchema } from '../components'

export const documentsAddUserHandler = new Hono().post(
  '/documents.add_user',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.annotate({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        }),
        userId: Schema.String.check(Schema.isUUID()),
        permission: Schema.optionalKey(PermissionSchema),
        owner: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Whether the user is an owner of the document. Owners are responsible for the document and can manage its access. An owner must be granted the manage permission.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
