import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DbaasServiceNameSchema } from '../components'

export const dbaasMigrationStatusHandler = new Hono().get(
  '/dbaas-migration-status/:name',
  tbValidator('param', Type.Object({ name: DbaasServiceNameSchema })),
  (c) => { throw new Error('Not implemented') },
)
