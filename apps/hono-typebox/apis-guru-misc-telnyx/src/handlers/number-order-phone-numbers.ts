import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { UpdateNumberOrderPhoneNumberRequestSchema } from '../components'

export const numberOrderPhoneNumbersHandler = new Hono()
  .get('/number_order_phone_numbers', (c) => { throw new Error('Not implemented') })
  .get(
    '/number_order_phone_numbers/:number_order_phone_number_id',
    tbValidator('param', Type.Object({ number_order_phone_number_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/number_order_phone_numbers/:number_order_phone_number_id',
    tbValidator('param', Type.Object({ number_order_phone_number_id: Type.String() })),
    tbValidator('json', UpdateNumberOrderPhoneNumberRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
