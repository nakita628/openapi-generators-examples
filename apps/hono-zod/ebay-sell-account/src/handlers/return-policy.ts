import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ReturnPolicyRequestSchema } from '../components'

export const returnPolicyHandler = new Hono()
  .get('/return_policy', sValidator('query', z.object({ marketplace_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/return_policy',
    sValidator('json', ReturnPolicyRequestSchema.meta({ description: 'Return policy request' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/return_policy/get_by_policy_name',
    sValidator('query', z.object({ marketplace_id: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/return_policy/:return_policy_id',
    sValidator('param', z.object({ return_policy_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/return_policy/:return_policy_id',
    sValidator('param', z.object({ return_policy_id: z.string() })),
    sValidator(
      'json',
      ReturnPolicyRequestSchema.meta({ description: 'Container for a return policy request.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/return_policy/:return_policy_id',
    sValidator('param', z.object({ return_policy_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
