import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const usageReportHandler = new Hono().get(
  '/usage-report',
  tbValidator('query', Type.Object({ period: Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
