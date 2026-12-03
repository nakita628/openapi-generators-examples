import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DbaasServiceNameSchema } from '../components'

export const dbaasMigrationStatusHandler = new Hono().get(
  '/dbaas-migration-status/:name',
  sValidator('param', type({ name: DbaasServiceNameSchema })),
  (c) => { throw new Error('Not implemented') },
)
