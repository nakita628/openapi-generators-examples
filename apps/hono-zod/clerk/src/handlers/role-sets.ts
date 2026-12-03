import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ReassignmentMappingsSchema } from '../components'

export const roleSetsHandler = new Hono()
  .get(
    '/role_sets',
    sValidator(
      'query',
      z.object({
        query: z.string().exactOptional(),
        order_by: z.string().default('-created_at').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(10)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/role_sets',
    sValidator(
      'json',
      z.strictObject({
        name: z.string().meta({ description: 'The name of the new role set' }),
        key: z
          .string()
          .meta({
            description:
              "A unique key for the role set. Must start with 'role_set:' and contain only lowercase alphanumeric characters and underscores.\nIf not provided, a key will be generated from the name.",
          })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ description: 'Optional description for the role set' })
          .exactOptional(),
        default_role_key: z
          .string()
          .meta({
            description:
              'The key of the role to use as the default role for new organization members.\nMust be one of the roles in the `roles` array.',
          }),
        creator_role_key: z
          .string()
          .meta({
            description:
              'The key of the role to assign to organization creators.\nMust be one of the roles in the `roles` array.',
          }),
        type: z
          .enum(['initial', 'custom'])
          .meta({
            description:
              'The type of the role set. "initial" role sets are the default for new organizations.\nOnly one role set can be "initial" per instance.',
          })
          .exactOptional(),
        roles: z
          .array(z.string())
          .meta({
            description:
              'Array of role keys to include in the role set.\nMust contain at least one role and no more than 10 roles.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/role_sets/:role_set_key_or_id',
    sValidator('param', z.object({ role_set_key_or_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/role_sets/:role_set_key_or_id',
    sValidator('param', z.object({ role_set_key_or_id: z.string() })),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .nullable()
          .meta({ description: 'The new name for the role set' })
          .exactOptional(),
        key: z
          .string()
          .nullable()
          .meta({
            description:
              "A unique key for the role set. Must start with 'role_set:' and contain only lowercase alphanumeric characters and underscores.",
          })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ description: 'Optional description for the role set' })
          .exactOptional(),
        type: z
          .literal('initial')
          .nullable()
          .meta({
            description:
              'Set to "initial" to make this the default role set for new organizations.\nOnly one role set can be "initial" per instance; setting this will change any existing initial role set to "custom".',
          })
          .exactOptional(),
        default_role_key: z
          .string()
          .nullable()
          .meta({
            description:
              'The key of the role to use as the default role for new organization members.\nMust be an existing role in the role set.',
          })
          .exactOptional(),
        creator_role_key: z
          .string()
          .nullable()
          .meta({
            description:
              'The key of the role to assign to organization creators.\nMust be an existing role in the role set.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/role_sets/:role_set_key_or_id/replace',
    sValidator('param', z.object({ role_set_key_or_id: z.string() })),
    sValidator(
      'json',
      z.object({
        dest_role_set_key: z.string().meta({ description: 'The key of the destination role set' }),
        reassignment_mappings: ReassignmentMappingsSchema.meta({
          description:
            'Mappings from source role keys to destination role keys.\nRequired if members have roles that need to be reassigned.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/role_sets/:role_set_key_or_id/roles',
    sValidator('param', z.object({ role_set_key_or_id: z.string() })),
    sValidator(
      'json',
      z.object({
        role_keys: z
          .array(z.string())
          .meta({
            description:
              'Array of role keys to add to the role set.\nMust contain at least one role and no more than 10 roles.',
          }),
        default_role_key: z
          .string()
          .meta({
            description: 'Optionally update the default role to one of the newly added roles.',
          })
          .exactOptional(),
        creator_role_key: z
          .string()
          .meta({
            description: 'Optionally update the creator role to one of the newly added roles.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/role_sets/:role_set_key_or_id/roles/replace',
    sValidator('param', z.object({ role_set_key_or_id: z.string() })),
    sValidator(
      'json',
      z.object({
        role_key: z
          .string()
          .meta({ description: 'The key of the role to remove from the role set' }),
        to_role_key: z.string().meta({ description: 'The key of the role to reassign members to' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
