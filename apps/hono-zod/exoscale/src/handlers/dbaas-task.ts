import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DbaasServiceNameSchema } from '../components'

export const dbaasTaskHandler = new Hono().get(
  '/dbaas-task/:service/:id',
  sValidator('param', z.object({ service: DbaasServiceNameSchema, id: z.uuid() })),
  (c) => { throw new Error('Not implemented') },
)
