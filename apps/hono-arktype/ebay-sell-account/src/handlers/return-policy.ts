import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ReturnPolicyRequestSchema } from '../components'

export const returnPolicyHandler = new Hono()
  .get('/return_policy', sValidator('query', type({ marketplace_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/return_policy',
    sValidator('json', ReturnPolicyRequestSchema.describe('Return policy request')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/return_policy/get_by_policy_name',
    sValidator('query', type({ marketplace_id: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/return_policy/:return_policy_id',
    sValidator('param', type({ return_policy_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/return_policy/:return_policy_id',
    sValidator('param', type({ return_policy_id: 'string' })),
    sValidator(
      'json',
      ReturnPolicyRequestSchema.describe('Container for a return policy request.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/return_policy/:return_policy_id',
    sValidator('param', type({ return_policy_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
