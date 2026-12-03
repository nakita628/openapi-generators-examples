import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CustomPolicyCreateRequestSchema, CustomPolicyRequestSchema } from '../components'

export const customPolicyHandler = new Hono()
  .get(
    '/custom_policy/',
    sValidator('query', v.partial(v.object({ policy_types: v.string() }))),
    sValidator('header', v.object({ 'x-ebay-c-marketplace-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/custom_policy/',
    sValidator('header', v.object({ 'x-ebay-c-marketplace-id': v.string() })),
    sValidator(
      'json',
      v.pipe(
        CustomPolicyCreateRequestSchema,
        v.description('Request to create a new Custom Policy.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/custom_policy/:custom_policy_id',
    sValidator('param', v.object({ custom_policy_id: v.string() })),
    sValidator('header', v.object({ 'x-ebay-c-marketplace-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/custom_policy/:custom_policy_id',
    sValidator('param', v.object({ custom_policy_id: v.string() })),
    sValidator('header', v.object({ 'x-ebay-c-marketplace-id': v.string() })),
    sValidator(
      'json',
      v.pipe(
        CustomPolicyRequestSchema,
        v.description('Request to update a current custom policy.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
