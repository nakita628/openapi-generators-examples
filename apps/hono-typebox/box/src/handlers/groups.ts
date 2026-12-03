import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const groupsHandler = new Hono()
  .get(
    '/groups',
    tbValidator(
      'query',
      Type.Object({
        filter_term: Type.Optional(Type.String()),
        fields: Type.Optional(Type.Array(Type.String())),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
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
    '/groups',
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({
          description:
            'The name of the new group to be created. This name must be unique\nwithin the enterprise.',
          examples: ['Customer Support'],
        }),
        provenance: Type.Optional(
          Type.String({
            maxLength: 255,
            description:
              'Keeps track of which external source this group is\ncoming, for example `Active Directory`, or `Okta`.\n\nSetting this will also prevent Box admins from editing\nthe group name and its members directly via the Box\nweb application.\n\nThis is desirable for one-way syncing of groups.',
            examples: ['Active Directory'],
          }),
        ),
        external_sync_identifier: Type.Optional(
          Type.String({
            description:
              'An arbitrary identifier that can be used by\nexternal group sync tools to link this Box Group to\nan external group.\n\nExample values of this field\ncould be an **Active Directory Object ID** or a **Google\nGroup ID**.\n\nWe recommend you use of this field in\norder to avoid issues when group names are updated in\neither Box or external systems.',
            examples: ['AD:123456'],
          }),
        ),
        description: Type.Optional(
          Type.String({
            maxLength: 255,
            description: 'A human readable description of the group.',
            examples: ['"Customer Support Group - as imported from Active Directory"'],
          }),
        ),
        invitability_level: Type.Optional(
          Type.Union(
            [
              Type.Literal('admins_only'),
              Type.Literal('admins_and_members'),
              Type.Literal('all_managed_users'),
            ],
            {
              description:
                "Specifies who can invite the group to collaborate\non folders.\n\nWhen set to `admins_only` the enterprise admin, co-admins,\nand the group's admin can invite the group.\n\nWhen set to `admins_and_members` all the admins listed\nabove and group members can invite the group.\n\nWhen set to `all_managed_users` all managed users in the\nenterprise can invite the group.",
              examples: ['admins_only'],
            },
          ),
        ),
        member_viewability_level: Type.Optional(
          Type.Union(
            [
              Type.Literal('admins_only'),
              Type.Literal('admins_and_members'),
              Type.Literal('all_managed_users'),
            ],
            {
              description:
                "Specifies who can see the members of the group.\n\n* `admins_only` - the enterprise admin, co-admins, group's\n  group admin.\n* `admins_and_members` - all admins and group members.\n* `all_managed_users` - all managed users in the\n  enterprise.",
              examples: ['admins_only'],
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/terminate_sessions',
    tbValidator(
      'json',
      Type.Object({
        group_ids: Type.Array(Type.String(), {
          description: 'A list of group IDs.',
          examples: [['123456', '456789']],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:group_id',
    tbValidator('param', Type.Object({ group_id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/groups/:group_id',
    tbValidator('param', Type.Object({ group_id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.String({
            description:
              'The name of the new group to be created. Must be unique within the\nenterprise.',
            examples: ['Customer Support'],
          }),
        ),
        provenance: Type.Optional(
          Type.String({
            maxLength: 255,
            description:
              'Keeps track of which external source this group is\ncoming, for example `Active Directory`, or `Okta`.\n\nSetting this will also prevent Box admins from editing\nthe group name and its members directly via the Box\nweb application.\n\nThis is desirable for one-way syncing of groups.',
            examples: ['Active Directory'],
          }),
        ),
        external_sync_identifier: Type.Optional(
          Type.String({
            description:
              'An arbitrary identifier that can be used by\nexternal group sync tools to link this Box Group to\nan external group.\n\nExample values of this field\ncould be an **Active Directory Object ID** or a **Google\nGroup ID**.\n\nWe recommend you use of this field in\norder to avoid issues when group names are updated in\neither Box or external systems.',
            examples: ['AD:123456'],
          }),
        ),
        description: Type.Optional(
          Type.String({
            maxLength: 255,
            description: 'A human readable description of the group.',
            examples: ['"Customer Support Group - as imported from Active Directory"'],
          }),
        ),
        invitability_level: Type.Optional(
          Type.Union(
            [
              Type.Literal('admins_only'),
              Type.Literal('admins_and_members'),
              Type.Literal('all_managed_users'),
            ],
            {
              description:
                "Specifies who can invite the group to collaborate\non folders.\n\nWhen set to `admins_only` the enterprise admin, co-admins,\nand the group's admin can invite the group.\n\nWhen set to `admins_and_members` all the admins listed\nabove and group members can invite the group.\n\nWhen set to `all_managed_users` all managed users in the\nenterprise can invite the group.",
              examples: ['admins_only'],
            },
          ),
        ),
        member_viewability_level: Type.Optional(
          Type.Union(
            [
              Type.Literal('admins_only'),
              Type.Literal('admins_and_members'),
              Type.Literal('all_managed_users'),
            ],
            {
              description:
                "Specifies who can see the members of the group.\n\n* `admins_only` - the enterprise admin, co-admins, group's\n  group admin.\n* `admins_and_members` - all admins and group members.\n* `all_managed_users` - all managed users in the\n  enterprise.",
              examples: ['admins_only'],
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:group_id',
    tbValidator('param', Type.Object({ group_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:group_id/memberships',
    tbValidator('param', Type.Object({ group_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:group_id/collaborations',
    tbValidator('param', Type.Object({ group_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
