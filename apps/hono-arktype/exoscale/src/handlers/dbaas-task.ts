import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DbaasServiceNameSchema } from '../components'

export const dbaasTaskHandler = new Hono().get(
  '/dbaas-task/:service/:id',
  sValidator('param', type({ service: DbaasServiceNameSchema, id: 'string.uuid' })),
  (c) => { throw new Error('Not implemented') },
)
