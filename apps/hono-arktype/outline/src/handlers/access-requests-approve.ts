import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const accessRequestsApproveHandler = new Hono().post(
  '/accessRequests.approve',
  sValidator(
    'json',
    type({
      id: type('string.uuid').describe('Unique identifier for the access request.'),
      'permission?': type("'read' | 'read_write' | 'admin'").describe(
        'The permission to grant the requesting user.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
