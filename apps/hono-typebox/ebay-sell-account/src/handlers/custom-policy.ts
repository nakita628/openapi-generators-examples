import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CustomPolicyCreateRequestSchema, CustomPolicyRequestSchema } from '../components'

export const customPolicyHandler = new Hono()
  .get(
    '/custom_policy/',
    tbValidator('query', Type.Object({ policy_types: Type.Optional(Type.String()) })),
    tbValidator('header', Type.Object({ 'x-ebay-c-marketplace-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/custom_policy/',
    tbValidator('header', Type.Object({ 'x-ebay-c-marketplace-id': Type.String() })),
    tbValidator('json', CustomPolicyCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/custom_policy/:custom_policy_id',
    tbValidator('param', Type.Object({ custom_policy_id: Type.String() })),
    tbValidator('header', Type.Object({ 'x-ebay-c-marketplace-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/custom_policy/:custom_policy_id',
    tbValidator('param', Type.Object({ custom_policy_id: Type.String() })),
    tbValidator('header', Type.Object({ 'x-ebay-c-marketplace-id': Type.String() })),
    tbValidator('json', CustomPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
