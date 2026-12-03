import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ReportSchema } from '../components'

export const checkHandler = new Hono().post(
  '/check',
  sValidator('header', z.object({ 'kh-run-uuid': z.string() })),
  sValidator('json', ReportSchema),
  (c) => { throw new Error('Not implemented') },
)
