import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const groupsHandler = new Hono()
  .get(
    '/groups',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter_term: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isLessThanOrEqualToBigInt(1000n),
            ),
          ),
          offset: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description:
              'The name of the new group to be created. This name must be unique\nwithin the enterprise.',
            jsonSchemaExamples: ['Customer Support'],
          }),
          provenance: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description:
                'Keeps track of which external source this group is\ncoming, for example `Active Directory`, or `Okta`.\n\nSetting this will also prevent Box admins from editing\nthe group name and its members directly via the Box\nweb application.\n\nThis is desirable for one-way syncing of groups.',
              jsonSchemaExamples: ['Active Directory'],
            }),
          ),
          external_sync_identifier: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An arbitrary identifier that can be used by\nexternal group sync tools to link this Box Group to\nan external group.\n\nExample values of this field\ncould be an **Active Directory Object ID** or a **Google\nGroup ID**.\n\nWe recommend you use of this field in\norder to avoid issues when group names are updated in\neither Box or external systems.',
              jsonSchemaExamples: ['AD:123456'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'A human readable description of the group.',
              jsonSchemaExamples: ['"Customer Support Group - as imported from Active Directory"'],
            }),
          ),
          invitability_level: Schema.optionalKey(
            Schema.Literals(['admins_only', 'admins_and_members', 'all_managed_users']).annotate({
              description:
                "Specifies who can invite the group to collaborate\non folders.\n\nWhen set to `admins_only` the enterprise admin, co-admins,\nand the group's admin can invite the group.\n\nWhen set to `admins_and_members` all the admins listed\nabove and group members can invite the group.\n\nWhen set to `all_managed_users` all managed users in the\nenterprise can invite the group.",
              jsonSchemaExamples: ['admins_only'],
            }),
          ),
          member_viewability_level: Schema.optionalKey(
            Schema.Literals(['admins_only', 'admins_and_members', 'all_managed_users']).annotate({
              description:
                "Specifies who can see the members of the group.\n\n* `admins_only` - the enterprise admin, co-admins, group's\n  group admin.\n* `admins_and_members` - all admins and group members.\n* `all_managed_users` - all managed users in the\n  enterprise.",
              jsonSchemaExamples: ['admins_only'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/terminate_sessions',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_ids: Schema.Array(Schema.String).annotate({
            description: 'A list of group IDs.',
            jsonSchemaExamples: [['123456', '456789']],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:group_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ group_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/groups/:group_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ group_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the new group to be created. Must be unique within the\nenterprise.',
              jsonSchemaExamples: ['Customer Support'],
            }),
          ),
          provenance: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description:
                'Keeps track of which external source this group is\ncoming, for example `Active Directory`, or `Okta`.\n\nSetting this will also prevent Box admins from editing\nthe group name and its members directly via the Box\nweb application.\n\nThis is desirable for one-way syncing of groups.',
              jsonSchemaExamples: ['Active Directory'],
            }),
          ),
          external_sync_identifier: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An arbitrary identifier that can be used by\nexternal group sync tools to link this Box Group to\nan external group.\n\nExample values of this field\ncould be an **Active Directory Object ID** or a **Google\nGroup ID**.\n\nWe recommend you use of this field in\norder to avoid issues when group names are updated in\neither Box or external systems.',
              jsonSchemaExamples: ['AD:123456'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'A human readable description of the group.',
              jsonSchemaExamples: ['"Customer Support Group - as imported from Active Directory"'],
            }),
          ),
          invitability_level: Schema.optionalKey(
            Schema.Literals(['admins_only', 'admins_and_members', 'all_managed_users']).annotate({
              description:
                "Specifies who can invite the group to collaborate\non folders.\n\nWhen set to `admins_only` the enterprise admin, co-admins,\nand the group's admin can invite the group.\n\nWhen set to `admins_and_members` all the admins listed\nabove and group members can invite the group.\n\nWhen set to `all_managed_users` all managed users in the\nenterprise can invite the group.",
              jsonSchemaExamples: ['admins_only'],
            }),
          ),
          member_viewability_level: Schema.optionalKey(
            Schema.Literals(['admins_only', 'admins_and_members', 'all_managed_users']).annotate({
              description:
                "Specifies who can see the members of the group.\n\n* `admins_only` - the enterprise admin, co-admins, group's\n  group admin.\n* `admins_and_members` - all admins and group members.\n* `all_managed_users` - all managed users in the\n  enterprise.",
              jsonSchemaExamples: ['admins_only'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:group_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ group_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:group_id/memberships',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ group_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isLessThanOrEqualToBigInt(1000n),
            ),
          ),
          offset: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:group_id/collaborations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ group_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isLessThanOrEqualToBigInt(1000n),
            ),
          ),
          offset: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
