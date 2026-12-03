import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { EvaluatePolicyRequestSchema, PolicySaveRequestSchema } from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/policy-engine/evaluate',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', EvaluatePolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/policy-engine/policies',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/policy-engine/policies/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/policy-engine/policies/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', PolicySaveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/policy-engine/policies/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', PolicySaveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/policy-engine/policies/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
