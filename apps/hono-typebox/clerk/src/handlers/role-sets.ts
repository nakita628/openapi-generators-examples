import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ReassignmentMappingsSchema } from '../components'

export const roleSetsHandler = new Hono()
  .get(
    '/role_sets',
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String()),
        order_by: Type.Optional(Type.String({ default: '-created_at' })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/role_sets',
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String({ description: 'The name of the new role set' }),
          key: Type.Optional(
            Type.String({
              description:
                "A unique key for the role set. Must start with 'role_set:' and contain only lowercase alphanumeric characters and underscores.\nIf not provided, a key will be generated from the name.",
            }),
          ),
          description: Type.Optional(
            Type.Union([
              Type.String({ description: 'Optional description for the role set' }),
              Type.Null(),
            ]),
          ),
          default_role_key: Type.String({
            description:
              'The key of the role to use as the default role for new organization members.\nMust be one of the roles in the `roles` array.',
          }),
          creator_role_key: Type.String({
            description:
              'The key of the role to assign to organization creators.\nMust be one of the roles in the `roles` array.',
          }),
          type: Type.Optional(
            Type.Union([Type.Literal('initial'), Type.Literal('custom')], {
              description:
                'The type of the role set. "initial" role sets are the default for new organizations.\nOnly one role set can be "initial" per instance.',
            }),
          ),
          roles: Type.Array(Type.String(), {
            description:
              'Array of role keys to include in the role set.\nMust contain at least one role and no more than 10 roles.',
          }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/role_sets/:role_set_key_or_id',
    tbValidator('param', Type.Object({ role_set_key_or_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/role_sets/:role_set_key_or_id',
    tbValidator('param', Type.Object({ role_set_key_or_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.Union([Type.String({ description: 'The new name for the role set' }), Type.Null()]),
        ),
        key: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "A unique key for the role set. Must start with 'role_set:' and contain only lowercase alphanumeric characters and underscores.",
            }),
            Type.Null(),
          ]),
        ),
        description: Type.Optional(
          Type.Union([
            Type.String({ description: 'Optional description for the role set' }),
            Type.Null(),
          ]),
        ),
        type: Type.Optional(
          Type.Union([
            Type.Literal('initial', {
              description:
                'Set to "initial" to make this the default role set for new organizations.\nOnly one role set can be "initial" per instance; setting this will change any existing initial role set to "custom".',
            }),
            Type.Null(),
          ]),
        ),
        default_role_key: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The key of the role to use as the default role for new organization members.\nMust be an existing role in the role set.',
            }),
            Type.Null(),
          ]),
        ),
        creator_role_key: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The key of the role to assign to organization creators.\nMust be an existing role in the role set.',
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/role_sets/:role_set_key_or_id/replace',
    tbValidator('param', Type.Object({ role_set_key_or_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        dest_role_set_key: Type.String({ description: 'The key of the destination role set' }),
        reassignment_mappings: Type.Optional(ReassignmentMappingsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/role_sets/:role_set_key_or_id/roles',
    tbValidator('param', Type.Object({ role_set_key_or_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        role_keys: Type.Array(Type.String(), {
          description:
            'Array of role keys to add to the role set.\nMust contain at least one role and no more than 10 roles.',
        }),
        default_role_key: Type.Optional(
          Type.String({
            description: 'Optionally update the default role to one of the newly added roles.',
          }),
        ),
        creator_role_key: Type.Optional(
          Type.String({
            description: 'Optionally update the creator role to one of the newly added roles.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/role_sets/:role_set_key_or_id/roles/replace',
    tbValidator('param', Type.Object({ role_set_key_or_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        role_key: Type.String({ description: 'The key of the role to remove from the role set' }),
        to_role_key: Type.String({ description: 'The key of the role to reassign members to' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
