import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DbaasServiceNameSchema } from '../components'

export const dbaasMigrationStatusHandler = new Hono().get(
  '/dbaas-migration-status/:name',
  sValidator('param', v.object({ name: DbaasServiceNameSchema })),
  (c) => { throw new Error('Not implemented') },
)
