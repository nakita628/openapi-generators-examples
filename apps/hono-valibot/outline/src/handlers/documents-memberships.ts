import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PermissionSchema } from '../components'

export const documentsMembershipsHandler = new Hono().post(
  '/documents.memberships',
  sValidator(
    'json',
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
        v.metadata({ examples: ['hDYep1TPAM'] }),
      ),
      query: v.optional(
        v.pipe(v.string(), v.description('If set, will filter the results by user name')),
      ),
      permission: v.optional(PermissionSchema),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
