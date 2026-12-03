import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ReassignmentMappingsSchema } from '../components'

export const roleSetsHandler = new Hono()
  .get(
    '/role_sets',
    sValidator(
      'query',
      type({
        'query?': 'string',
        'order_by?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/role_sets',
    sValidator(
      'json',
      type({
        name: type('string').describe('The name of the new role set'),
        'key?': type('string').describe(
          "A unique key for the role set. Must start with 'role_set:' and contain only lowercase alphanumeric characters and underscores.\nIf not provided, a key will be generated from the name.",
        ),
        'description?': type('string | null').describe('Optional description for the role set'),
        default_role_key: type('string').describe(
          'The key of the role to use as the default role for new organization members.\nMust be one of the roles in the `roles` array.',
        ),
        creator_role_key: type('string').describe(
          'The key of the role to assign to organization creators.\nMust be one of the roles in the `roles` array.',
        ),
        'type?': type("'initial' | 'custom'").describe(
          'The type of the role set. "initial" role sets are the default for new organizations.\nOnly one role set can be "initial" per instance.',
        ),
        roles: type('string[]').describe(
          'Array of role keys to include in the role set.\nMust contain at least one role and no more than 10 roles.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/role_sets/:role_set_key_or_id',
    sValidator('param', type({ role_set_key_or_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/role_sets/:role_set_key_or_id',
    sValidator('param', type({ role_set_key_or_id: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string | null').describe('The new name for the role set'),
        'key?': type('string | null').describe(
          "A unique key for the role set. Must start with 'role_set:' and contain only lowercase alphanumeric characters and underscores.",
        ),
        'description?': type('string | null').describe('Optional description for the role set'),
        'type?': type("'initial' | null").describe(
          'Set to "initial" to make this the default role set for new organizations.\nOnly one role set can be "initial" per instance; setting this will change any existing initial role set to "custom".',
        ),
        'default_role_key?': type('string | null').describe(
          'The key of the role to use as the default role for new organization members.\nMust be an existing role in the role set.',
        ),
        'creator_role_key?': type('string | null').describe(
          'The key of the role to assign to organization creators.\nMust be an existing role in the role set.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/role_sets/:role_set_key_or_id/replace',
    sValidator('param', type({ role_set_key_or_id: 'string' })),
    sValidator(
      'json',
      type({
        dest_role_set_key: type('string').describe('The key of the destination role set'),
        'reassignment_mappings?': ReassignmentMappingsSchema.describe(
          'Mappings from source role keys to destination role keys.\nRequired if members have roles that need to be reassigned.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/role_sets/:role_set_key_or_id/roles',
    sValidator('param', type({ role_set_key_or_id: 'string' })),
    sValidator(
      'json',
      type({
        role_keys: type('string[]').describe(
          'Array of role keys to add to the role set.\nMust contain at least one role and no more than 10 roles.',
        ),
        'default_role_key?': type('string').describe(
          'Optionally update the default role to one of the newly added roles.',
        ),
        'creator_role_key?': type('string').describe(
          'Optionally update the creator role to one of the newly added roles.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/role_sets/:role_set_key_or_id/roles/replace',
    sValidator('param', type({ role_set_key_or_id: 'string' })),
    sValidator(
      'json',
      type({
        role_key: type('string').describe('The key of the role to remove from the role set'),
        to_role_key: type('string').describe('The key of the role to reassign members to'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
