import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DbaasServiceNameSchema } from '../components'

export const dbaasMigrationStatusHandler = new Hono().get(
  '/dbaas-migration-status/:name',
  sValidator('param', z.object({ name: DbaasServiceNameSchema })),
  (c) => { throw new Error('Not implemented') },
)
