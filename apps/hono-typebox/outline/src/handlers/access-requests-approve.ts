import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const accessRequestsApproveHandler = new Hono().post(
  '/accessRequests.approve',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid', description: 'Unique identifier for the access request.' }),
      permission: Type.Optional(
        Type.Union([Type.Literal('read'), Type.Literal('read_write'), Type.Literal('admin')], {
          description: 'The permission to grant the requesting user.',
          default: 'read',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
