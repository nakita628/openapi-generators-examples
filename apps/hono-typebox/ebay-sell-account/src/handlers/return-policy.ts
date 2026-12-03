import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ReturnPolicyRequestSchema } from '../components'

export const returnPolicyHandler = new Hono()
  .get(
    '/return_policy',
    tbValidator('query', Type.Object({ marketplace_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/return_policy', tbValidator('json', ReturnPolicyRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/return_policy/get_by_policy_name',
    tbValidator('query', Type.Object({ marketplace_id: Type.String(), name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/return_policy/:return_policy_id',
    tbValidator('param', Type.Object({ return_policy_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/return_policy/:return_policy_id',
    tbValidator('param', Type.Object({ return_policy_id: Type.String() })),
    tbValidator('json', ReturnPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/return_policy/:return_policy_id',
    tbValidator('param', Type.Object({ return_policy_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
