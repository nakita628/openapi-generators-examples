import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PermissionSchema } from '../components'

export const documentsAddGroupHandler = new Hono().post(
  '/documents.add_group',
  sValidator(
    'json',
    type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      groupId: 'string.uuid',
      'permission?': PermissionSchema,
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
