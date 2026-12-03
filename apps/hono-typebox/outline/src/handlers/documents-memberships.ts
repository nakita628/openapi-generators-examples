import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PermissionSchema } from '../components'

export const documentsMembershipsHandler = new Hono().post(
  '/documents.memberships',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        examples: ['hDYep1TPAM'],
      }),
      query: Type.Optional(
        Type.String({ description: 'If set, will filter the results by user name' }),
      ),
      permission: Type.Optional(PermissionSchema),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
