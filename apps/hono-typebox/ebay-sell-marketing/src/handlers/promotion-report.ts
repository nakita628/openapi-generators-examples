import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const promotionReportHandler = new Hono().get(
  '/promotion_report',
  tbValidator(
    'query',
    Type.Object({
      limit: Type.Optional(Type.String()),
      marketplace_id: Type.String(),
      offset: Type.Optional(Type.String()),
      promotion_status: Type.Optional(Type.String()),
      promotion_type: Type.Optional(Type.String()),
      q: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
