import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ReportSchema } from '../components'

export const checkHandler = new Hono().post(
  '/check',
  sValidator('header', type({ 'kh-run-uuid': 'string' })),
  sValidator('json', ReportSchema),
  (c) => { throw new Error('Not implemented') },
)
