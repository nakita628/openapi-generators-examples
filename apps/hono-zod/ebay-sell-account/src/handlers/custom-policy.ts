import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CustomPolicyCreateRequestSchema, CustomPolicyRequestSchema } from '../components'

export const customPolicyHandler = new Hono()
  .get(
    '/custom_policy/',
    sValidator('query', z.object({ policy_types: z.string().exactOptional() })),
    sValidator('header', z.object({ 'x-ebay-c-marketplace-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/custom_policy/',
    sValidator('header', z.object({ 'x-ebay-c-marketplace-id': z.string() })),
    sValidator(
      'json',
      CustomPolicyCreateRequestSchema.meta({
        description: 'Request to create a new Custom Policy.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/custom_policy/:custom_policy_id',
    sValidator('param', z.object({ custom_policy_id: z.string() })),
    sValidator('header', z.object({ 'x-ebay-c-marketplace-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/custom_policy/:custom_policy_id',
    sValidator('param', z.object({ custom_policy_id: z.string() })),
    sValidator('header', z.object({ 'x-ebay-c-marketplace-id': z.string() })),
    sValidator(
      'json',
      CustomPolicyRequestSchema.meta({ description: 'Request to update a current custom policy.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
