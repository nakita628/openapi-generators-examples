import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CustomPolicyCreateRequestSchema, CustomPolicyRequestSchema } from '../components'

export const customPolicyHandler = new Hono()
  .get(
    '/custom_policy/',
    sValidator('query', type({ 'policy_types?': 'string' })),
    sValidator('header', type({ 'x-ebay-c-marketplace-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/custom_policy/',
    sValidator('header', type({ 'x-ebay-c-marketplace-id': 'string' })),
    sValidator(
      'json',
      CustomPolicyCreateRequestSchema.describe('Request to create a new Custom Policy.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/custom_policy/:custom_policy_id',
    sValidator('param', type({ custom_policy_id: 'string' })),
    sValidator('header', type({ 'x-ebay-c-marketplace-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/custom_policy/:custom_policy_id',
    sValidator('param', type({ custom_policy_id: 'string' })),
    sValidator('header', type({ 'x-ebay-c-marketplace-id': 'string' })),
    sValidator(
      'json',
      CustomPolicyRequestSchema.describe('Request to update a current custom policy.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
