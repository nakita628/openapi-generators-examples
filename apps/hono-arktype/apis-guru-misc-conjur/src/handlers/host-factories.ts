import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const hostFactoriesHandler = new Hono().post(
  '/host_factories/hosts',
  sValidator('header', type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })),
  sValidator(
    'form',
    type({
      'annotations?': type({}).describe('Annotations to apply to the new host'),
      id: type('string').describe(
        'Identifier of the host to be created. It will be created within the account of the host factory.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
