import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UpdateNumberOrderPhoneNumberRequestSchema } from '../components'

export const numberOrderPhoneNumbersHandler = new Hono()
  .get('/number_order_phone_numbers', (c) => { throw new Error('Not implemented') })
  .get(
    '/number_order_phone_numbers/:number_order_phone_number_id',
    sValidator('param', v.object({ number_order_phone_number_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/number_order_phone_numbers/:number_order_phone_number_id',
    sValidator('param', v.object({ number_order_phone_number_id: v.string() })),
    sValidator('json', UpdateNumberOrderPhoneNumberRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
