import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const customerUpdateJsonHandler = new Hono().put(
  '/customer.update.json',
  sValidator(
    'query',
    type({
      id: 'string',
      'group_id?': 'string',
      'group_ids?': 'string',
      'first_name?': 'string',
      'last_name?': 'string',
      'news_letter_subscription?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'tags?': 'string',
      'address_book_id_{x}?': 'string',
      'address_book_first_name_{x}?': 'string',
      'address_book_last_name_{x}?': 'string',
      'address_book_company_{x}?': 'string',
      'address_book_phone_{x}?': 'string',
      'address_book_address1_{x}?': 'string',
      'address_book_address2_{x}?': 'string',
      'address_book_city_{x}?': 'string',
      'address_book_country_{x}?': 'string',
      'address_book_state_{x}?': 'string',
      'address_book_postcode_{x}?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
