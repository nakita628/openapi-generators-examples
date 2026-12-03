import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const identityHandler = new Hono().post(
  '/identity/verify_id',
  sValidator(
    'header',
    type({
      'galaxy-ap-name?': 'string',
      'galaxy-ap-password?': 'string',
      'galaxy-search-type?': 'string',
    }),
  ),
  sValidator(
    'json',
    type({
      'Address?': type({ 'addressLine1?': 'string', 'addressLine2?': 'string' }),
      'Age?': 'number',
      'Dob?': 'string',
      'Email?': 'string',
      'FirstName?': 'string',
      'LastName?': 'string',
      'MiddleName?': 'string',
      'PhoneNumber?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
