import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AddWorkspaceRequestSchema } from '../components'

export const workspacesHandler = new Hono()
  .get('/workspaces', (c) => { throw new Error('Not implemented') })
  .post(
    '/workspaces',
    sValidator('json', Schema.toStandardSchemaV1(AddWorkspaceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
