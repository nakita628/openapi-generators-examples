import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const crmCheckHandler = new Hono().get(
  '/crm_check/car/:vin',
  tbValidator('param', Type.Object({ vin: Type.String({ minLength: 10 }) })),
  tbValidator(
    'query',
    Type.Object({
      api_key: Type.Optional(Type.String()),
      sale_date: Type.String({ minLength: 8 }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
