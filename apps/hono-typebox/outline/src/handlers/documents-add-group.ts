import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PermissionSchema } from '../components'

export const documentsAddGroupHandler = new Hono().post(
  '/documents.add_group',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      }),
      groupId: Type.String({ format: 'uuid' }),
      permission: Type.Optional(PermissionSchema),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
