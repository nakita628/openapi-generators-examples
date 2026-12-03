import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DbaasServiceNameSchema } from '../components'

export const dbaasTaskHandler = new Hono().get(
  '/dbaas-task/:service/:id',
  tbValidator(
    'param',
    Type.Object({ service: DbaasServiceNameSchema, id: Type.String({ format: 'uuid' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
