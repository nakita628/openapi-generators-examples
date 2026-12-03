import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const workspacesHandler = new Hono()
  .get(
    '/workspaces/workspaceId',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ workspaceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/workspaceId',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ workspaceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
