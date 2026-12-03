import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ReturnPolicyRequestSchema } from '../components'

export const returnPolicyHandler = new Hono()
  .get('/return_policy', sValidator('query', v.object({ marketplace_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/return_policy',
    sValidator('json', v.pipe(ReturnPolicyRequestSchema, v.description('Return policy request'))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/return_policy/get_by_policy_name',
    sValidator('query', v.object({ marketplace_id: v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/return_policy/:return_policy_id',
    sValidator('param', v.object({ return_policy_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/return_policy/:return_policy_id',
    sValidator('param', v.object({ return_policy_id: v.string() })),
    sValidator(
      'json',
      v.pipe(ReturnPolicyRequestSchema, v.description('Container for a return policy request.')),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/return_policy/:return_policy_id',
    sValidator('param', v.object({ return_policy_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
