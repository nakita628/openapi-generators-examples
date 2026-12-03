import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PermissionSchema } from '../components'

export const documentsAddUserHandler = new Hono().post(
  '/documents.add_user',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      }),
      userId: Type.String({ format: 'uuid' }),
      permission: Type.Optional(PermissionSchema),
      owner: Type.Optional(
        Type.Boolean({
          description:
            'Whether the user is an owner of the document. Owners are responsible for the document and can manage its access. An owner must be granted the manage permission.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
