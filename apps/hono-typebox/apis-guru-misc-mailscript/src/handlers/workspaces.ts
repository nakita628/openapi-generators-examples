import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { AddWorkspaceRequestSchema } from '../components'

export const workspacesHandler = new Hono()
  .get('/workspaces', (c) => { throw new Error('Not implemented') })
  .post('/workspaces', tbValidator('json', AddWorkspaceRequestSchema), (c) => { throw new Error('Not implemented') })
