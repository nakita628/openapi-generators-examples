import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ReportSchema } from '../components'

export const checkHandler = new Hono().post(
  '/check',
  tbValidator('header', Type.Object({ 'kh-run-uuid': Type.String() })),
  tbValidator('json', ReportSchema),
  (c) => { throw new Error('Not implemented') },
)
