import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ResourceIdSchema } from '../components'

export const amlHandler = new Hono().get(
  '/aml',
  sValidator(
    'query',
    type({ firstName: 'string', lastName: 'string', 'dob?': 'string', 'country?': 'string' }),
  ),
  sValidator('header', type({ 'organization-id?': ResourceIdSchema })),
  (c) => { throw new Error('Not implemented') },
)
