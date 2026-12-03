import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PermissionSchema } from '../components'

export const documentsAddUserHandler = new Hono().post(
  '/documents.add_user',
  sValidator(
    'json',
    type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      userId: 'string.uuid',
      'permission?': PermissionSchema,
      'owner?': type('boolean').describe(
        'Whether the user is an owner of the document. Owners are responsible for the document and can manage its access. An owner must be granted the manage permission.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
