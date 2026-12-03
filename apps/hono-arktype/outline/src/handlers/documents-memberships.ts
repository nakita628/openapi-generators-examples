import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PermissionSchema } from '../components'

export const documentsMembershipsHandler = new Hono().post(
  '/documents.memberships',
  sValidator(
    'json',
    type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      'query?': type('string').describe('If set, will filter the results by user name'),
      'permission?': PermissionSchema,
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
