import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const groupsInfoHandler = new Hono().post(
  '/groups.info',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid', description: 'Unique identifier for the group.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
