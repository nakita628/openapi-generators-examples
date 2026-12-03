import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const groupsHandler = new Hono()
  .get(
    '/groups',
    sValidator(
      'query',
      v.object({
        filter_term: v.optional(v.string()),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups',
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the new group to be created. This name must be unique\nwithin the enterprise.',
          ),
          v.metadata({ examples: ['Customer Support'] }),
        ),
        provenance: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description(
              'Keeps track of which external source this group is\ncoming, for example `Active Directory`, or `Okta`.\n\nSetting this will also prevent Box admins from editing\nthe group name and its members directly via the Box\nweb application.\n\nThis is desirable for one-way syncing of groups.',
            ),
            v.metadata({ examples: ['Active Directory'] }),
          ),
        ),
        external_sync_identifier: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An arbitrary identifier that can be used by\nexternal group sync tools to link this Box Group to\nan external group.\n\nExample values of this field\ncould be an **Active Directory Object ID** or a **Google\nGroup ID**.\n\nWe recommend you use of this field in\norder to avoid issues when group names are updated in\neither Box or external systems.',
            ),
            v.metadata({ examples: ['AD:123456'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('A human readable description of the group.'),
            v.metadata({
              examples: ['"Customer Support Group - as imported from Active Directory"'],
            }),
          ),
        ),
        invitability_level: v.optional(
          v.pipe(
            v.picklist(['admins_only', 'admins_and_members', 'all_managed_users']),
            v.description(
              "Specifies who can invite the group to collaborate\non folders.\n\nWhen set to `admins_only` the enterprise admin, co-admins,\nand the group's admin can invite the group.\n\nWhen set to `admins_and_members` all the admins listed\nabove and group members can invite the group.\n\nWhen set to `all_managed_users` all managed users in the\nenterprise can invite the group.",
            ),
            v.metadata({ examples: ['admins_only'] }),
          ),
        ),
        member_viewability_level: v.optional(
          v.pipe(
            v.picklist(['admins_only', 'admins_and_members', 'all_managed_users']),
            v.description(
              "Specifies who can see the members of the group.\n\n* `admins_only` - the enterprise admin, co-admins, group's\n  group admin.\n* `admins_and_members` - all admins and group members.\n* `all_managed_users` - all managed users in the\n  enterprise.",
            ),
            v.metadata({ examples: ['admins_only'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/terminate_sessions',
    sValidator(
      'json',
      v.object({
        group_ids: v.pipe(
          v.array(v.string()),
          v.description('A list of group IDs.'),
          v.metadata({ examples: [['123456', '456789']] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:group_id',
    sValidator('param', v.object({ group_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/groups/:group_id',
    sValidator('param', v.object({ group_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description(
              'The name of the new group to be created. Must be unique within the\nenterprise.',
            ),
            v.metadata({ examples: ['Customer Support'] }),
          ),
          provenance: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description(
              'Keeps track of which external source this group is\ncoming, for example `Active Directory`, or `Okta`.\n\nSetting this will also prevent Box admins from editing\nthe group name and its members directly via the Box\nweb application.\n\nThis is desirable for one-way syncing of groups.',
            ),
            v.metadata({ examples: ['Active Directory'] }),
          ),
          external_sync_identifier: v.pipe(
            v.string(),
            v.description(
              'An arbitrary identifier that can be used by\nexternal group sync tools to link this Box Group to\nan external group.\n\nExample values of this field\ncould be an **Active Directory Object ID** or a **Google\nGroup ID**.\n\nWe recommend you use of this field in\norder to avoid issues when group names are updated in\neither Box or external systems.',
            ),
            v.metadata({ examples: ['AD:123456'] }),
          ),
          description: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('A human readable description of the group.'),
            v.metadata({
              examples: ['"Customer Support Group - as imported from Active Directory"'],
            }),
          ),
          invitability_level: v.pipe(
            v.picklist(['admins_only', 'admins_and_members', 'all_managed_users']),
            v.description(
              "Specifies who can invite the group to collaborate\non folders.\n\nWhen set to `admins_only` the enterprise admin, co-admins,\nand the group's admin can invite the group.\n\nWhen set to `admins_and_members` all the admins listed\nabove and group members can invite the group.\n\nWhen set to `all_managed_users` all managed users in the\nenterprise can invite the group.",
            ),
            v.metadata({ examples: ['admins_only'] }),
          ),
          member_viewability_level: v.pipe(
            v.picklist(['admins_only', 'admins_and_members', 'all_managed_users']),
            v.description(
              "Specifies who can see the members of the group.\n\n* `admins_only` - the enterprise admin, co-admins, group's\n  group admin.\n* `admins_and_members` - all admins and group members.\n* `all_managed_users` - all managed users in the\n  enterprise.",
            ),
            v.metadata({ examples: ['admins_only'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/groups/:group_id', sValidator('param', v.object({ group_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/groups/:group_id/memberships',
    sValidator('param', v.object({ group_id: v.string() })),
    sValidator(
      'query',
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:group_id/collaborations',
    sValidator('param', v.object({ group_id: v.string() })),
    sValidator(
      'query',
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
