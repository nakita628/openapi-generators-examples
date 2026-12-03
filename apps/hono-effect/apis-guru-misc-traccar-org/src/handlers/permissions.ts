import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PermissionSchema } from '../components'

export const permissionsHandler = new Hono()
  .post('/permissions', sValidator('json', Schema.toStandardSchemaV1(PermissionSchema)), (c) => { throw new Error('Not implemented') })
  .delete(
    '/permissions',
    sValidator('json', Schema.toStandardSchemaV1(PermissionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
