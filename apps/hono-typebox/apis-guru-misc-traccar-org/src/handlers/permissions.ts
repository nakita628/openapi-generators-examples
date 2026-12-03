import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { PermissionSchema } from '../components'

export const permissionsHandler = new Hono()
  .post('/permissions', tbValidator('json', PermissionSchema), (c) => { throw new Error('Not implemented') })
  .delete('/permissions', tbValidator('json', PermissionSchema), (c) => { throw new Error('Not implemented') })
