import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ReportSchema } from '../components'

export const checkHandler = new Hono().post(
  '/check',
  sValidator('header', v.object({ 'kh-run-uuid': v.string() })),
  sValidator('json', ReportSchema),
  (c) => { throw new Error('Not implemented') },
)
