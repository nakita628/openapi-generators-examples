import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const userGroupsHandler = new Hono()
  .post(
    '/user_groups/create',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'The name of the user group.\n',
            jsonSchemaExamples: ['marketing'],
          }),
          description: Schema.String.annotate({
            description: 'The description of the user group.\n',
            jsonSchemaExamples: ['The marketing team.'],
          }),
          members: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ),
            ),
          ).annotate({
            description:
              'An array containing the user IDs of the initial members for the\nnew user group.\n',
            jsonSchemaExamples: [[1, 2, 3, 4]],
          }),
          subgroups: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ).annotate({
              description:
                'An array containing the IDs of the initial subgroups for the new\nuser group.\n\nUser can add subgroups to the new group irrespective of other\npermissions for the new group.\n\n**Changes**: New in Zulip 10.0 (feature level 311).\n',
              jsonSchemaExamples: [[11]],
            }),
          ),
          can_add_members_group: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'A [group-setting value][setting-values] defining the set of users who\nhave permission to add members to this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 305). Previously, this\npermission was controlled by the `can_manage_group` setting.\n\n[setting-values]: /api/group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n',
            })
              .check(
                Schema.makeFilter((input) =>
                  Schema.is(
                    Schema.Union([
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt())
                        .annotate({
                          description:
                            'The ID of the [user group](/help/user-groups) with this permission.\n',
                        }),
                      Schema.StructWithRest(
                        Schema.Struct({
                          direct_members: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.Array(
                                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                    .pipe(
                                      Schema.decodeTo(
                                        Schema.Finite,
                                        SchemaTransformation.transform({
                                          decode: (input) => Number(input),
                                          encode: (output) => String(output),
                                        }),
                                      ),
                                    )
                                    .check(Schema.isInt()),
                                ),
                              ),
                            ).annotate({
                              description:
                                'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                            }),
                          ),
                          direct_subgroups: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.Array(
                                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                    .pipe(
                                      Schema.decodeTo(
                                        Schema.Finite,
                                        SchemaTransformation.transform({
                                          decode: (input) => Number(input),
                                          encode: (output) => String(output),
                                        }),
                                      ),
                                    )
                                    .check(Schema.isInt()),
                                ),
                              ),
                            ).annotate({
                              description:
                                'The list of IDs of the groups in the collection of users with this permission.\n',
                            }),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      )
                        .check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              ['direct_members', 'direct_subgroups'].includes(key),
                            ),
                          ),
                        )
                        .annotate({ description: 'An object with these fields:\n' }),
                    ]),
                  )(input),
                ),
              )
              .annotate({ jsonSchemaExamples: [11] }),
          ),
          can_join_group: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'A [group-setting value][setting-values] defining the set of users who\nhave permission to join this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 301).\n\n[setting-values]: /api/group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n',
            })
              .check(
                Schema.makeFilter((input) =>
                  Schema.is(
                    Schema.Union([
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt())
                        .annotate({
                          description:
                            'The ID of the [user group](/help/user-groups) with this permission.\n',
                        }),
                      Schema.StructWithRest(
                        Schema.Struct({
                          direct_members: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.Array(
                                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                    .pipe(
                                      Schema.decodeTo(
                                        Schema.Finite,
                                        SchemaTransformation.transform({
                                          decode: (input) => Number(input),
                                          encode: (output) => String(output),
                                        }),
                                      ),
                                    )
                                    .check(Schema.isInt()),
                                ),
                              ),
                            ).annotate({
                              description:
                                'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                            }),
                          ),
                          direct_subgroups: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.Array(
                                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                    .pipe(
                                      Schema.decodeTo(
                                        Schema.Finite,
                                        SchemaTransformation.transform({
                                          decode: (input) => Number(input),
                                          encode: (output) => String(output),
                                        }),
                                      ),
                                    )
                                    .check(Schema.isInt()),
                                ),
                              ),
                            ).annotate({
                              description:
                                'The list of IDs of the groups in the collection of users with this permission.\n',
                            }),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      )
                        .check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              ['direct_members', 'direct_subgroups'].includes(key),
                            ),
                          ),
                        )
                        .annotate({ description: 'An object with these fields:\n' }),
                    ]),
                  )(input),
                ),
              )
              .annotate({ jsonSchemaExamples: [11] }),
          ),
          can_leave_group: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'A [group-setting value][setting-values] defining the set of users who\nhave permission to leave this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 308).\n\n[setting-values]: /api/group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n',
            })
              .check(
                Schema.makeFilter((input) =>
                  Schema.is(
                    Schema.Union([
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt())
                        .annotate({
                          description:
                            'The ID of the [user group](/help/user-groups) with this permission.\n',
                        }),
                      Schema.StructWithRest(
                        Schema.Struct({
                          direct_members: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.Array(
                                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                    .pipe(
                                      Schema.decodeTo(
                                        Schema.Finite,
                                        SchemaTransformation.transform({
                                          decode: (input) => Number(input),
                                          encode: (output) => String(output),
                                        }),
                                      ),
                                    )
                                    .check(Schema.isInt()),
                                ),
                              ),
                            ).annotate({
                              description:
                                'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                            }),
                          ),
                          direct_subgroups: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.Array(
                                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                    .pipe(
                                      Schema.decodeTo(
                                        Schema.Finite,
                                        SchemaTransformation.transform({
                                          decode: (input) => Number(input),
                                          encode: (output) => String(output),
                                        }),
                                      ),
                                    )
                                    .check(Schema.isInt()),
                                ),
                              ),
                            ).annotate({
                              description:
                                'The list of IDs of the groups in the collection of users with this permission.\n',
                            }),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      )
                        .check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              ['direct_members', 'direct_subgroups'].includes(key),
                            ),
                          ),
                        )
                        .annotate({ description: 'An object with these fields:\n' }),
                    ]),
                  )(input),
                ),
              )
              .annotate({ jsonSchemaExamples: [15] }),
          ),
          can_manage_group: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'A [group-setting value][setting-values] defining the set of users who\nhave permission to [manage this user group][manage-user-groups].\n\nThis setting cannot be set to `"role:internet"` and `"role:everyone"`\n[system groups][system-groups].\n\n**Changes**: New in Zulip 10.0 (feature level 283).\n\n[setting-values]: /api/group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n[manage-user-groups]: /help/manage-user-groups\n',
            })
              .check(
                Schema.makeFilter((input) =>
                  Schema.is(
                    Schema.Union([
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt())
                        .annotate({
                          description:
                            'The ID of the [user group](/help/user-groups) with this permission.\n',
                        }),
                      Schema.StructWithRest(
                        Schema.Struct({
                          direct_members: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.Array(
                                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                    .pipe(
                                      Schema.decodeTo(
                                        Schema.Finite,
                                        SchemaTransformation.transform({
                                          decode: (input) => Number(input),
                                          encode: (output) => String(output),
                                        }),
                                      ),
                                    )
                                    .check(Schema.isInt()),
                                ),
                              ),
                            ).annotate({
                              description:
                                'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                            }),
                          ),
                          direct_subgroups: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.Array(
                                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                    .pipe(
                                      Schema.decodeTo(
                                        Schema.Finite,
                                        SchemaTransformation.transform({
                                          decode: (input) => Number(input),
                                          encode: (output) => String(output),
                                        }),
                                      ),
                                    )
                                    .check(Schema.isInt()),
                                ),
                              ),
                            ).annotate({
                              description:
                                'The list of IDs of the groups in the collection of users with this permission.\n',
                            }),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      )
                        .check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              ['direct_members', 'direct_subgroups'].includes(key),
                            ),
                          ),
                        )
                        .annotate({ description: 'An object with these fields:\n' }),
                    ]),
                  )(input),
                ),
              )
              .annotate({ jsonSchemaExamples: [11] }),
          ),
          can_mention_group: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'A [group-setting value][setting-values] defining the set of users who\nhave permission to [mention this user group][mentions].\n\nThis setting cannot be set to `"role:internet"` and `"role:owners"`\n[system groups][system-groups].\n\nBefore Zulip 9.0 (feature level 258), this parameter could only be the\ninteger form of a [group-setting value][setting-values].\n\nBefore Zulip 8.0 (feature level 198), this parameter was named\n`can_mention_group_id`.\n\nNew in Zulip 8.0 (feature level 191). Previously, groups could be\nmentioned only if they were not [system groups][system-groups].\n\n[setting-values]: /api/group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n[mentions]: /help/mention-a-user-or-group\n',
            })
              .check(
                Schema.makeFilter((input) =>
                  Schema.is(
                    Schema.Union([
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt())
                        .annotate({
                          description:
                            'The ID of the [user group](/help/user-groups) with this permission.\n',
                        }),
                      Schema.StructWithRest(
                        Schema.Struct({
                          direct_members: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.Array(
                                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                    .pipe(
                                      Schema.decodeTo(
                                        Schema.Finite,
                                        SchemaTransformation.transform({
                                          decode: (input) => Number(input),
                                          encode: (output) => String(output),
                                        }),
                                      ),
                                    )
                                    .check(Schema.isInt()),
                                ),
                              ),
                            ).annotate({
                              description:
                                'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                            }),
                          ),
                          direct_subgroups: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.Array(
                                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                    .pipe(
                                      Schema.decodeTo(
                                        Schema.Finite,
                                        SchemaTransformation.transform({
                                          decode: (input) => Number(input),
                                          encode: (output) => String(output),
                                        }),
                                      ),
                                    )
                                    .check(Schema.isInt()),
                                ),
                              ),
                            ).annotate({
                              description:
                                'The list of IDs of the groups in the collection of users with this permission.\n',
                            }),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      )
                        .check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              ['direct_members', 'direct_subgroups'].includes(key),
                            ),
                          ),
                        )
                        .annotate({ description: 'An object with these fields:\n' }),
                    ]),
                  )(input),
                ),
              )
              .annotate({ jsonSchemaExamples: [11] }),
          ),
          can_remove_members_group: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'A [group-setting value][setting-values] defining the set of users who\nhave permission to remove members from this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 324). Previously, this\npermission was controlled by the `can_manage_group` setting.\n\n[setting-values]: /api/group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n',
            })
              .check(
                Schema.makeFilter((input) =>
                  Schema.is(
                    Schema.Union([
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt())
                        .annotate({
                          description:
                            'The ID of the [user group](/help/user-groups) with this permission.\n',
                        }),
                      Schema.StructWithRest(
                        Schema.Struct({
                          direct_members: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.Array(
                                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                    .pipe(
                                      Schema.decodeTo(
                                        Schema.Finite,
                                        SchemaTransformation.transform({
                                          decode: (input) => Number(input),
                                          encode: (output) => String(output),
                                        }),
                                      ),
                                    )
                                    .check(Schema.isInt()),
                                ),
                              ),
                            ).annotate({
                              description:
                                'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                            }),
                          ),
                          direct_subgroups: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.Array(
                                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                    .pipe(
                                      Schema.decodeTo(
                                        Schema.Finite,
                                        SchemaTransformation.transform({
                                          decode: (input) => Number(input),
                                          encode: (output) => String(output),
                                        }),
                                      ),
                                    )
                                    .check(Schema.isInt()),
                                ),
                              ),
                            ).annotate({
                              description:
                                'The list of IDs of the groups in the collection of users with this permission.\n',
                            }),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      )
                        .check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              ['direct_members', 'direct_subgroups'].includes(key),
                            ),
                          ),
                        )
                        .annotate({ description: 'An object with these fields:\n' }),
                    ]),
                  )(input),
                ),
              )
              .annotate({ jsonSchemaExamples: [11] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_groups/:user_group_id/members',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_group_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direct_member_only: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user_groups/:user_group_id/members',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_group_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          delete: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ).annotate({
              description: 'The list of user IDs to be removed from the user group.\n',
              jsonSchemaExamples: [[10]],
            }),
          ),
          add: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ).annotate({
              description: 'The list of user IDs to be added to the user group.\n',
              jsonSchemaExamples: [[12, 13]],
            }),
          ),
          delete_subgroups: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ).annotate({
              description:
                'The list of user group IDs to be removed from the user group.\n\n**Changes**: New in Zulip 10.0 (feature level 311).\n',
              jsonSchemaExamples: [[9]],
            }),
          ),
          add_subgroups: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ).annotate({
              description:
                'The list of user group IDs to be added to the user group.\n\n**Changes**: New in Zulip 10.0 (feature level 311).\n',
              jsonSchemaExamples: [[9]],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/user_groups/:user_group_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_group_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The new name of the group.\n\n**Changes**: Before Zulip 7.0 (feature level 165), this was\na required field.\n',
              jsonSchemaExamples: ['marketing team'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The new description of the group.\n\n**Changes**: Before Zulip 7.0 (feature level 165), this was\na required field.\n',
              jsonSchemaExamples: ['The marketing team.'],
            }),
          ),
          can_add_members_group: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'The set of users who have permission to add members to this user group\nexpressed as an [update to a group-setting value][update-group-setting].\n\n**Changes**: New in Zulip 10.0 (feature level 305). Previously, this\npermission was controlled by the `can_manage_group` setting.\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n',
              jsonSchemaExamples: [
                { new: { direct_members: [10], direct_subgroups: [11] }, old: 11 },
              ],
            }).check(
              Schema.makeFilter((input) =>
                Schema.is(
                  Schema.StructWithRest(
                    Schema.Struct({
                      new: Schema.Unknown.annotate({
                        description:
                          'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
                      }).check(
                        Schema.makeFilter((input) =>
                          Schema.is(
                            Schema.Union([
                              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Finite,
                                    SchemaTransformation.transform({
                                      decode: (input) => Number(input),
                                      encode: (output) => String(output),
                                    }),
                                  ),
                                )
                                .check(Schema.isInt())
                                .annotate({
                                  description:
                                    'The ID of the [user group](/help/user-groups) with this permission.\n',
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  direct_members: Schema.optionalKey(
                                    Schema.Unknown.pipe(
                                      Schema.decodeTo(
                                        Schema.Unknown,
                                        SchemaTransformation.transform<unknown, unknown>({
                                          decode: (input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          encode: (output) => output,
                                        }),
                                      ),
                                      Schema.decodeTo(
                                        Schema.Array(
                                          Schema.String.check(
                                            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                          )
                                            .pipe(
                                              Schema.decodeTo(
                                                Schema.Finite,
                                                SchemaTransformation.transform({
                                                  decode: (input) => Number(input),
                                                  encode: (output) => String(output),
                                                }),
                                              ),
                                            )
                                            .check(Schema.isInt()),
                                        ),
                                      ),
                                    ).annotate({
                                      description:
                                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                                    }),
                                  ),
                                  direct_subgroups: Schema.optionalKey(
                                    Schema.Unknown.pipe(
                                      Schema.decodeTo(
                                        Schema.Unknown,
                                        SchemaTransformation.transform<unknown, unknown>({
                                          decode: (input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          encode: (output) => output,
                                        }),
                                      ),
                                      Schema.decodeTo(
                                        Schema.Array(
                                          Schema.String.check(
                                            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                          )
                                            .pipe(
                                              Schema.decodeTo(
                                                Schema.Finite,
                                                SchemaTransformation.transform({
                                                  decode: (input) => Number(input),
                                                  encode: (output) => String(output),
                                                }),
                                              ),
                                            )
                                            .check(Schema.isInt()),
                                        ),
                                      ),
                                    ).annotate({
                                      description:
                                        'The list of IDs of the groups in the collection of users with this permission.\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['direct_members', 'direct_subgroups'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({ description: 'An object with these fields:\n' }),
                            ]),
                          )(input),
                        ),
                      ),
                      old: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          description:
                            'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
                        }).check(
                          Schema.makeFilter((input) =>
                            Schema.is(
                              Schema.Union([
                                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                  .pipe(
                                    Schema.decodeTo(
                                      Schema.Finite,
                                      SchemaTransformation.transform({
                                        decode: (input) => Number(input),
                                        encode: (output) => String(output),
                                      }),
                                    ),
                                  )
                                  .check(Schema.isInt())
                                  .annotate({
                                    description:
                                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                                  }),
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    direct_members: Schema.optionalKey(
                                      Schema.Unknown.pipe(
                                        Schema.decodeTo(
                                          Schema.Unknown,
                                          SchemaTransformation.transform<unknown, unknown>({
                                            decode: (input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            encode: (output) => output,
                                          }),
                                        ),
                                        Schema.decodeTo(
                                          Schema.Array(
                                            Schema.String.check(
                                              Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                            )
                                              .pipe(
                                                Schema.decodeTo(
                                                  Schema.Finite,
                                                  SchemaTransformation.transform({
                                                    decode: (input) => Number(input),
                                                    encode: (output) => String(output),
                                                  }),
                                                ),
                                              )
                                              .check(Schema.isInt()),
                                          ),
                                        ),
                                      ).annotate({
                                        description:
                                          'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                                      }),
                                    ),
                                    direct_subgroups: Schema.optionalKey(
                                      Schema.Unknown.pipe(
                                        Schema.decodeTo(
                                          Schema.Unknown,
                                          SchemaTransformation.transform<unknown, unknown>({
                                            decode: (input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            encode: (output) => output,
                                          }),
                                        ),
                                        Schema.decodeTo(
                                          Schema.Array(
                                            Schema.String.check(
                                              Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                            )
                                              .pipe(
                                                Schema.decodeTo(
                                                  Schema.Finite,
                                                  SchemaTransformation.transform({
                                                    decode: (input) => Number(input),
                                                    encode: (output) => String(output),
                                                  }),
                                                ),
                                              )
                                              .check(Schema.isInt()),
                                          ),
                                        ),
                                      ).annotate({
                                        description:
                                          'The list of IDs of the groups in the collection of users with this permission.\n',
                                      }),
                                    ),
                                  }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                )
                                  .check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        ['direct_members', 'direct_subgroups'].includes(key),
                                      ),
                                    ),
                                  )
                                  .annotate({ description: 'An object with these fields:\n' }),
                              ]),
                            )(input),
                          ),
                        ),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['new', 'old'].includes(key)),
                    ),
                  ),
                )(input),
              ),
            ),
          ),
          can_join_group: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'The set of users who have permission to join this user group\nexpressed as an [update to a group-setting value][update-group-setting].\n\n**Changes**: New in Zulip 10.0 (feature level 301).\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n',
              jsonSchemaExamples: [
                { new: { direct_members: [10], direct_subgroups: [11] }, old: 11 },
              ],
            }).check(
              Schema.makeFilter((input) =>
                Schema.is(
                  Schema.StructWithRest(
                    Schema.Struct({
                      new: Schema.Unknown.annotate({
                        description:
                          'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
                      }).check(
                        Schema.makeFilter((input) =>
                          Schema.is(
                            Schema.Union([
                              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Finite,
                                    SchemaTransformation.transform({
                                      decode: (input) => Number(input),
                                      encode: (output) => String(output),
                                    }),
                                  ),
                                )
                                .check(Schema.isInt())
                                .annotate({
                                  description:
                                    'The ID of the [user group](/help/user-groups) with this permission.\n',
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  direct_members: Schema.optionalKey(
                                    Schema.Unknown.pipe(
                                      Schema.decodeTo(
                                        Schema.Unknown,
                                        SchemaTransformation.transform<unknown, unknown>({
                                          decode: (input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          encode: (output) => output,
                                        }),
                                      ),
                                      Schema.decodeTo(
                                        Schema.Array(
                                          Schema.String.check(
                                            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                          )
                                            .pipe(
                                              Schema.decodeTo(
                                                Schema.Finite,
                                                SchemaTransformation.transform({
                                                  decode: (input) => Number(input),
                                                  encode: (output) => String(output),
                                                }),
                                              ),
                                            )
                                            .check(Schema.isInt()),
                                        ),
                                      ),
                                    ).annotate({
                                      description:
                                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                                    }),
                                  ),
                                  direct_subgroups: Schema.optionalKey(
                                    Schema.Unknown.pipe(
                                      Schema.decodeTo(
                                        Schema.Unknown,
                                        SchemaTransformation.transform<unknown, unknown>({
                                          decode: (input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          encode: (output) => output,
                                        }),
                                      ),
                                      Schema.decodeTo(
                                        Schema.Array(
                                          Schema.String.check(
                                            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                          )
                                            .pipe(
                                              Schema.decodeTo(
                                                Schema.Finite,
                                                SchemaTransformation.transform({
                                                  decode: (input) => Number(input),
                                                  encode: (output) => String(output),
                                                }),
                                              ),
                                            )
                                            .check(Schema.isInt()),
                                        ),
                                      ),
                                    ).annotate({
                                      description:
                                        'The list of IDs of the groups in the collection of users with this permission.\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['direct_members', 'direct_subgroups'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({ description: 'An object with these fields:\n' }),
                            ]),
                          )(input),
                        ),
                      ),
                      old: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          description:
                            'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
                        }).check(
                          Schema.makeFilter((input) =>
                            Schema.is(
                              Schema.Union([
                                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                  .pipe(
                                    Schema.decodeTo(
                                      Schema.Finite,
                                      SchemaTransformation.transform({
                                        decode: (input) => Number(input),
                                        encode: (output) => String(output),
                                      }),
                                    ),
                                  )
                                  .check(Schema.isInt())
                                  .annotate({
                                    description:
                                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                                  }),
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    direct_members: Schema.optionalKey(
                                      Schema.Unknown.pipe(
                                        Schema.decodeTo(
                                          Schema.Unknown,
                                          SchemaTransformation.transform<unknown, unknown>({
                                            decode: (input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            encode: (output) => output,
                                          }),
                                        ),
                                        Schema.decodeTo(
                                          Schema.Array(
                                            Schema.String.check(
                                              Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                            )
                                              .pipe(
                                                Schema.decodeTo(
                                                  Schema.Finite,
                                                  SchemaTransformation.transform({
                                                    decode: (input) => Number(input),
                                                    encode: (output) => String(output),
                                                  }),
                                                ),
                                              )
                                              .check(Schema.isInt()),
                                          ),
                                        ),
                                      ).annotate({
                                        description:
                                          'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                                      }),
                                    ),
                                    direct_subgroups: Schema.optionalKey(
                                      Schema.Unknown.pipe(
                                        Schema.decodeTo(
                                          Schema.Unknown,
                                          SchemaTransformation.transform<unknown, unknown>({
                                            decode: (input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            encode: (output) => output,
                                          }),
                                        ),
                                        Schema.decodeTo(
                                          Schema.Array(
                                            Schema.String.check(
                                              Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                            )
                                              .pipe(
                                                Schema.decodeTo(
                                                  Schema.Finite,
                                                  SchemaTransformation.transform({
                                                    decode: (input) => Number(input),
                                                    encode: (output) => String(output),
                                                  }),
                                                ),
                                              )
                                              .check(Schema.isInt()),
                                          ),
                                        ),
                                      ).annotate({
                                        description:
                                          'The list of IDs of the groups in the collection of users with this permission.\n',
                                      }),
                                    ),
                                  }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                )
                                  .check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        ['direct_members', 'direct_subgroups'].includes(key),
                                      ),
                                    ),
                                  )
                                  .annotate({ description: 'An object with these fields:\n' }),
                              ]),
                            )(input),
                          ),
                        ),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['new', 'old'].includes(key)),
                    ),
                  ),
                )(input),
              ),
            ),
          ),
          can_leave_group: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'The set of users who have permission to leave this user group\nexpressed as an [update to a group-setting value][update-group-setting].\n\n**Changes**: New in Zulip 10.0 (feature level 308).\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n',
              jsonSchemaExamples: [
                { new: { direct_members: [10], direct_subgroups: [11] }, old: 15 },
              ],
            }).check(
              Schema.makeFilter((input) =>
                Schema.is(
                  Schema.StructWithRest(
                    Schema.Struct({
                      new: Schema.Unknown.annotate({
                        description:
                          'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
                      }).check(
                        Schema.makeFilter((input) =>
                          Schema.is(
                            Schema.Union([
                              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Finite,
                                    SchemaTransformation.transform({
                                      decode: (input) => Number(input),
                                      encode: (output) => String(output),
                                    }),
                                  ),
                                )
                                .check(Schema.isInt())
                                .annotate({
                                  description:
                                    'The ID of the [user group](/help/user-groups) with this permission.\n',
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  direct_members: Schema.optionalKey(
                                    Schema.Unknown.pipe(
                                      Schema.decodeTo(
                                        Schema.Unknown,
                                        SchemaTransformation.transform<unknown, unknown>({
                                          decode: (input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          encode: (output) => output,
                                        }),
                                      ),
                                      Schema.decodeTo(
                                        Schema.Array(
                                          Schema.String.check(
                                            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                          )
                                            .pipe(
                                              Schema.decodeTo(
                                                Schema.Finite,
                                                SchemaTransformation.transform({
                                                  decode: (input) => Number(input),
                                                  encode: (output) => String(output),
                                                }),
                                              ),
                                            )
                                            .check(Schema.isInt()),
                                        ),
                                      ),
                                    ).annotate({
                                      description:
                                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                                    }),
                                  ),
                                  direct_subgroups: Schema.optionalKey(
                                    Schema.Unknown.pipe(
                                      Schema.decodeTo(
                                        Schema.Unknown,
                                        SchemaTransformation.transform<unknown, unknown>({
                                          decode: (input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          encode: (output) => output,
                                        }),
                                      ),
                                      Schema.decodeTo(
                                        Schema.Array(
                                          Schema.String.check(
                                            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                          )
                                            .pipe(
                                              Schema.decodeTo(
                                                Schema.Finite,
                                                SchemaTransformation.transform({
                                                  decode: (input) => Number(input),
                                                  encode: (output) => String(output),
                                                }),
                                              ),
                                            )
                                            .check(Schema.isInt()),
                                        ),
                                      ),
                                    ).annotate({
                                      description:
                                        'The list of IDs of the groups in the collection of users with this permission.\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['direct_members', 'direct_subgroups'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({ description: 'An object with these fields:\n' }),
                            ]),
                          )(input),
                        ),
                      ),
                      old: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          description:
                            'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
                        }).check(
                          Schema.makeFilter((input) =>
                            Schema.is(
                              Schema.Union([
                                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                  .pipe(
                                    Schema.decodeTo(
                                      Schema.Finite,
                                      SchemaTransformation.transform({
                                        decode: (input) => Number(input),
                                        encode: (output) => String(output),
                                      }),
                                    ),
                                  )
                                  .check(Schema.isInt())
                                  .annotate({
                                    description:
                                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                                  }),
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    direct_members: Schema.optionalKey(
                                      Schema.Unknown.pipe(
                                        Schema.decodeTo(
                                          Schema.Unknown,
                                          SchemaTransformation.transform<unknown, unknown>({
                                            decode: (input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            encode: (output) => output,
                                          }),
                                        ),
                                        Schema.decodeTo(
                                          Schema.Array(
                                            Schema.String.check(
                                              Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                            )
                                              .pipe(
                                                Schema.decodeTo(
                                                  Schema.Finite,
                                                  SchemaTransformation.transform({
                                                    decode: (input) => Number(input),
                                                    encode: (output) => String(output),
                                                  }),
                                                ),
                                              )
                                              .check(Schema.isInt()),
                                          ),
                                        ),
                                      ).annotate({
                                        description:
                                          'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                                      }),
                                    ),
                                    direct_subgroups: Schema.optionalKey(
                                      Schema.Unknown.pipe(
                                        Schema.decodeTo(
                                          Schema.Unknown,
                                          SchemaTransformation.transform<unknown, unknown>({
                                            decode: (input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            encode: (output) => output,
                                          }),
                                        ),
                                        Schema.decodeTo(
                                          Schema.Array(
                                            Schema.String.check(
                                              Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                            )
                                              .pipe(
                                                Schema.decodeTo(
                                                  Schema.Finite,
                                                  SchemaTransformation.transform({
                                                    decode: (input) => Number(input),
                                                    encode: (output) => String(output),
                                                  }),
                                                ),
                                              )
                                              .check(Schema.isInt()),
                                          ),
                                        ),
                                      ).annotate({
                                        description:
                                          'The list of IDs of the groups in the collection of users with this permission.\n',
                                      }),
                                    ),
                                  }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                )
                                  .check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        ['direct_members', 'direct_subgroups'].includes(key),
                                      ),
                                    ),
                                  )
                                  .annotate({ description: 'An object with these fields:\n' }),
                              ]),
                            )(input),
                          ),
                        ),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['new', 'old'].includes(key)),
                    ),
                  ),
                )(input),
              ),
            ),
          ),
          can_manage_group: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'The set of users who have permission to [manage this user group][manage-user-groups]\nexpressed as an [update to a group-setting value][update-group-setting].\n\nThis setting cannot be set to `"role:internet"` and `"role:everyone"`\n[system groups][system-groups].\n\n**Changes**: New in Zulip 10.0 (feature level 283).\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n[manage-user-groups]: /help/manage-user-groups\n',
              jsonSchemaExamples: [
                { new: { direct_members: [10], direct_subgroups: [11] }, old: 11 },
              ],
            }).check(
              Schema.makeFilter((input) =>
                Schema.is(
                  Schema.StructWithRest(
                    Schema.Struct({
                      new: Schema.Unknown.annotate({
                        description:
                          'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
                      }).check(
                        Schema.makeFilter((input) =>
                          Schema.is(
                            Schema.Union([
                              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Finite,
                                    SchemaTransformation.transform({
                                      decode: (input) => Number(input),
                                      encode: (output) => String(output),
                                    }),
                                  ),
                                )
                                .check(Schema.isInt())
                                .annotate({
                                  description:
                                    'The ID of the [user group](/help/user-groups) with this permission.\n',
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  direct_members: Schema.optionalKey(
                                    Schema.Unknown.pipe(
                                      Schema.decodeTo(
                                        Schema.Unknown,
                                        SchemaTransformation.transform<unknown, unknown>({
                                          decode: (input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          encode: (output) => output,
                                        }),
                                      ),
                                      Schema.decodeTo(
                                        Schema.Array(
                                          Schema.String.check(
                                            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                          )
                                            .pipe(
                                              Schema.decodeTo(
                                                Schema.Finite,
                                                SchemaTransformation.transform({
                                                  decode: (input) => Number(input),
                                                  encode: (output) => String(output),
                                                }),
                                              ),
                                            )
                                            .check(Schema.isInt()),
                                        ),
                                      ),
                                    ).annotate({
                                      description:
                                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                                    }),
                                  ),
                                  direct_subgroups: Schema.optionalKey(
                                    Schema.Unknown.pipe(
                                      Schema.decodeTo(
                                        Schema.Unknown,
                                        SchemaTransformation.transform<unknown, unknown>({
                                          decode: (input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          encode: (output) => output,
                                        }),
                                      ),
                                      Schema.decodeTo(
                                        Schema.Array(
                                          Schema.String.check(
                                            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                          )
                                            .pipe(
                                              Schema.decodeTo(
                                                Schema.Finite,
                                                SchemaTransformation.transform({
                                                  decode: (input) => Number(input),
                                                  encode: (output) => String(output),
                                                }),
                                              ),
                                            )
                                            .check(Schema.isInt()),
                                        ),
                                      ),
                                    ).annotate({
                                      description:
                                        'The list of IDs of the groups in the collection of users with this permission.\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['direct_members', 'direct_subgroups'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({ description: 'An object with these fields:\n' }),
                            ]),
                          )(input),
                        ),
                      ),
                      old: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          description:
                            'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
                        }).check(
                          Schema.makeFilter((input) =>
                            Schema.is(
                              Schema.Union([
                                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                  .pipe(
                                    Schema.decodeTo(
                                      Schema.Finite,
                                      SchemaTransformation.transform({
                                        decode: (input) => Number(input),
                                        encode: (output) => String(output),
                                      }),
                                    ),
                                  )
                                  .check(Schema.isInt())
                                  .annotate({
                                    description:
                                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                                  }),
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    direct_members: Schema.optionalKey(
                                      Schema.Unknown.pipe(
                                        Schema.decodeTo(
                                          Schema.Unknown,
                                          SchemaTransformation.transform<unknown, unknown>({
                                            decode: (input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            encode: (output) => output,
                                          }),
                                        ),
                                        Schema.decodeTo(
                                          Schema.Array(
                                            Schema.String.check(
                                              Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                            )
                                              .pipe(
                                                Schema.decodeTo(
                                                  Schema.Finite,
                                                  SchemaTransformation.transform({
                                                    decode: (input) => Number(input),
                                                    encode: (output) => String(output),
                                                  }),
                                                ),
                                              )
                                              .check(Schema.isInt()),
                                          ),
                                        ),
                                      ).annotate({
                                        description:
                                          'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                                      }),
                                    ),
                                    direct_subgroups: Schema.optionalKey(
                                      Schema.Unknown.pipe(
                                        Schema.decodeTo(
                                          Schema.Unknown,
                                          SchemaTransformation.transform<unknown, unknown>({
                                            decode: (input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            encode: (output) => output,
                                          }),
                                        ),
                                        Schema.decodeTo(
                                          Schema.Array(
                                            Schema.String.check(
                                              Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                            )
                                              .pipe(
                                                Schema.decodeTo(
                                                  Schema.Finite,
                                                  SchemaTransformation.transform({
                                                    decode: (input) => Number(input),
                                                    encode: (output) => String(output),
                                                  }),
                                                ),
                                              )
                                              .check(Schema.isInt()),
                                          ),
                                        ),
                                      ).annotate({
                                        description:
                                          'The list of IDs of the groups in the collection of users with this permission.\n',
                                      }),
                                    ),
                                  }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                )
                                  .check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        ['direct_members', 'direct_subgroups'].includes(key),
                                      ),
                                    ),
                                  )
                                  .annotate({ description: 'An object with these fields:\n' }),
                              ]),
                            )(input),
                          ),
                        ),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['new', 'old'].includes(key)),
                    ),
                  ),
                )(input),
              ),
            ),
          ),
          can_mention_group: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'The set of users who have permission to [mention this group][mentions],\nexpressed as an [update to a group-setting value][update-group-setting].\n\nThis setting cannot be set to `"role:internet"` and `"role:owners"`\n[system groups][system-groups].\n\n**Changes**: In Zulip 9.0 (feature level 260), this parameter was\nupdated to only accept an object with the `old` and `new` fields\ndescribed below. Prior to this feature level, this parameter could be\neither of the two forms of a [group-setting value][setting-values].\n\nBefore Zulip 9.0 (feature level 258), this parameter could only be the\ninteger form of a [group-setting value][setting-values].\n\nBefore Zulip 8.0 (feature level 198), this parameter was named\n`can_mention_group_id`.\n\nNew in Zulip 8.0 (feature level 191). Previously, groups could be\nmentioned only if they were not [system groups][system-groups].\n\n[mentions]: /help/mention-a-user-or-group\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n[setting-values]: /api/group-setting-values\n',
              jsonSchemaExamples: [
                { new: { direct_members: [10], direct_subgroups: [11] }, old: 11 },
              ],
            }).check(
              Schema.makeFilter((input) =>
                Schema.is(
                  Schema.StructWithRest(
                    Schema.Struct({
                      new: Schema.Unknown.annotate({
                        description:
                          'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
                      }).check(
                        Schema.makeFilter((input) =>
                          Schema.is(
                            Schema.Union([
                              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Finite,
                                    SchemaTransformation.transform({
                                      decode: (input) => Number(input),
                                      encode: (output) => String(output),
                                    }),
                                  ),
                                )
                                .check(Schema.isInt())
                                .annotate({
                                  description:
                                    'The ID of the [user group](/help/user-groups) with this permission.\n',
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  direct_members: Schema.optionalKey(
                                    Schema.Unknown.pipe(
                                      Schema.decodeTo(
                                        Schema.Unknown,
                                        SchemaTransformation.transform<unknown, unknown>({
                                          decode: (input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          encode: (output) => output,
                                        }),
                                      ),
                                      Schema.decodeTo(
                                        Schema.Array(
                                          Schema.String.check(
                                            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                          )
                                            .pipe(
                                              Schema.decodeTo(
                                                Schema.Finite,
                                                SchemaTransformation.transform({
                                                  decode: (input) => Number(input),
                                                  encode: (output) => String(output),
                                                }),
                                              ),
                                            )
                                            .check(Schema.isInt()),
                                        ),
                                      ),
                                    ).annotate({
                                      description:
                                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                                    }),
                                  ),
                                  direct_subgroups: Schema.optionalKey(
                                    Schema.Unknown.pipe(
                                      Schema.decodeTo(
                                        Schema.Unknown,
                                        SchemaTransformation.transform<unknown, unknown>({
                                          decode: (input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          encode: (output) => output,
                                        }),
                                      ),
                                      Schema.decodeTo(
                                        Schema.Array(
                                          Schema.String.check(
                                            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                          )
                                            .pipe(
                                              Schema.decodeTo(
                                                Schema.Finite,
                                                SchemaTransformation.transform({
                                                  decode: (input) => Number(input),
                                                  encode: (output) => String(output),
                                                }),
                                              ),
                                            )
                                            .check(Schema.isInt()),
                                        ),
                                      ),
                                    ).annotate({
                                      description:
                                        'The list of IDs of the groups in the collection of users with this permission.\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['direct_members', 'direct_subgroups'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({ description: 'An object with these fields:\n' }),
                            ]),
                          )(input),
                        ),
                      ),
                      old: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          description:
                            'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
                        }).check(
                          Schema.makeFilter((input) =>
                            Schema.is(
                              Schema.Union([
                                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                  .pipe(
                                    Schema.decodeTo(
                                      Schema.Finite,
                                      SchemaTransformation.transform({
                                        decode: (input) => Number(input),
                                        encode: (output) => String(output),
                                      }),
                                    ),
                                  )
                                  .check(Schema.isInt())
                                  .annotate({
                                    description:
                                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                                  }),
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    direct_members: Schema.optionalKey(
                                      Schema.Unknown.pipe(
                                        Schema.decodeTo(
                                          Schema.Unknown,
                                          SchemaTransformation.transform<unknown, unknown>({
                                            decode: (input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            encode: (output) => output,
                                          }),
                                        ),
                                        Schema.decodeTo(
                                          Schema.Array(
                                            Schema.String.check(
                                              Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                            )
                                              .pipe(
                                                Schema.decodeTo(
                                                  Schema.Finite,
                                                  SchemaTransformation.transform({
                                                    decode: (input) => Number(input),
                                                    encode: (output) => String(output),
                                                  }),
                                                ),
                                              )
                                              .check(Schema.isInt()),
                                          ),
                                        ),
                                      ).annotate({
                                        description:
                                          'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                                      }),
                                    ),
                                    direct_subgroups: Schema.optionalKey(
                                      Schema.Unknown.pipe(
                                        Schema.decodeTo(
                                          Schema.Unknown,
                                          SchemaTransformation.transform<unknown, unknown>({
                                            decode: (input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            encode: (output) => output,
                                          }),
                                        ),
                                        Schema.decodeTo(
                                          Schema.Array(
                                            Schema.String.check(
                                              Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                            )
                                              .pipe(
                                                Schema.decodeTo(
                                                  Schema.Finite,
                                                  SchemaTransformation.transform({
                                                    decode: (input) => Number(input),
                                                    encode: (output) => String(output),
                                                  }),
                                                ),
                                              )
                                              .check(Schema.isInt()),
                                          ),
                                        ),
                                      ).annotate({
                                        description:
                                          'The list of IDs of the groups in the collection of users with this permission.\n',
                                      }),
                                    ),
                                  }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                )
                                  .check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        ['direct_members', 'direct_subgroups'].includes(key),
                                      ),
                                    ),
                                  )
                                  .annotate({ description: 'An object with these fields:\n' }),
                              ]),
                            )(input),
                          ),
                        ),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['new', 'old'].includes(key)),
                    ),
                  ),
                )(input),
              ),
            ),
          ),
          can_remove_members_group: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'The set of users who have permission to remove members from this user group\nexpressed as an [update to a group-setting value][update-group-setting].\n\n**Changes**: New in Zulip 10.0 (feature level 324). Previously, this\npermission was controlled by the `can_manage_group` setting.\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n',
              jsonSchemaExamples: [
                { new: { direct_members: [10], direct_subgroups: [11] }, old: 11 },
              ],
            }).check(
              Schema.makeFilter((input) =>
                Schema.is(
                  Schema.StructWithRest(
                    Schema.Struct({
                      new: Schema.Unknown.annotate({
                        description:
                          'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
                      }).check(
                        Schema.makeFilter((input) =>
                          Schema.is(
                            Schema.Union([
                              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Finite,
                                    SchemaTransformation.transform({
                                      decode: (input) => Number(input),
                                      encode: (output) => String(output),
                                    }),
                                  ),
                                )
                                .check(Schema.isInt())
                                .annotate({
                                  description:
                                    'The ID of the [user group](/help/user-groups) with this permission.\n',
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  direct_members: Schema.optionalKey(
                                    Schema.Unknown.pipe(
                                      Schema.decodeTo(
                                        Schema.Unknown,
                                        SchemaTransformation.transform<unknown, unknown>({
                                          decode: (input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          encode: (output) => output,
                                        }),
                                      ),
                                      Schema.decodeTo(
                                        Schema.Array(
                                          Schema.String.check(
                                            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                          )
                                            .pipe(
                                              Schema.decodeTo(
                                                Schema.Finite,
                                                SchemaTransformation.transform({
                                                  decode: (input) => Number(input),
                                                  encode: (output) => String(output),
                                                }),
                                              ),
                                            )
                                            .check(Schema.isInt()),
                                        ),
                                      ),
                                    ).annotate({
                                      description:
                                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                                    }),
                                  ),
                                  direct_subgroups: Schema.optionalKey(
                                    Schema.Unknown.pipe(
                                      Schema.decodeTo(
                                        Schema.Unknown,
                                        SchemaTransformation.transform<unknown, unknown>({
                                          decode: (input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          encode: (output) => output,
                                        }),
                                      ),
                                      Schema.decodeTo(
                                        Schema.Array(
                                          Schema.String.check(
                                            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                          )
                                            .pipe(
                                              Schema.decodeTo(
                                                Schema.Finite,
                                                SchemaTransformation.transform({
                                                  decode: (input) => Number(input),
                                                  encode: (output) => String(output),
                                                }),
                                              ),
                                            )
                                            .check(Schema.isInt()),
                                        ),
                                      ),
                                    ).annotate({
                                      description:
                                        'The list of IDs of the groups in the collection of users with this permission.\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['direct_members', 'direct_subgroups'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({ description: 'An object with these fields:\n' }),
                            ]),
                          )(input),
                        ),
                      ),
                      old: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          description:
                            'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
                        }).check(
                          Schema.makeFilter((input) =>
                            Schema.is(
                              Schema.Union([
                                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                  .pipe(
                                    Schema.decodeTo(
                                      Schema.Finite,
                                      SchemaTransformation.transform({
                                        decode: (input) => Number(input),
                                        encode: (output) => String(output),
                                      }),
                                    ),
                                  )
                                  .check(Schema.isInt())
                                  .annotate({
                                    description:
                                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                                  }),
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    direct_members: Schema.optionalKey(
                                      Schema.Unknown.pipe(
                                        Schema.decodeTo(
                                          Schema.Unknown,
                                          SchemaTransformation.transform<unknown, unknown>({
                                            decode: (input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            encode: (output) => output,
                                          }),
                                        ),
                                        Schema.decodeTo(
                                          Schema.Array(
                                            Schema.String.check(
                                              Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                            )
                                              .pipe(
                                                Schema.decodeTo(
                                                  Schema.Finite,
                                                  SchemaTransformation.transform({
                                                    decode: (input) => Number(input),
                                                    encode: (output) => String(output),
                                                  }),
                                                ),
                                              )
                                              .check(Schema.isInt()),
                                          ),
                                        ),
                                      ).annotate({
                                        description:
                                          'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                                      }),
                                    ),
                                    direct_subgroups: Schema.optionalKey(
                                      Schema.Unknown.pipe(
                                        Schema.decodeTo(
                                          Schema.Unknown,
                                          SchemaTransformation.transform<unknown, unknown>({
                                            decode: (input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            encode: (output) => output,
                                          }),
                                        ),
                                        Schema.decodeTo(
                                          Schema.Array(
                                            Schema.String.check(
                                              Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                            )
                                              .pipe(
                                                Schema.decodeTo(
                                                  Schema.Finite,
                                                  SchemaTransformation.transform({
                                                    decode: (input) => Number(input),
                                                    encode: (output) => String(output),
                                                  }),
                                                ),
                                              )
                                              .check(Schema.isInt()),
                                          ),
                                        ),
                                      ).annotate({
                                        description:
                                          'The list of IDs of the groups in the collection of users with this permission.\n',
                                      }),
                                    ),
                                  }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                )
                                  .check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        ['direct_members', 'direct_subgroups'].includes(key),
                                      ),
                                    ),
                                  )
                                  .annotate({ description: 'An object with these fields:\n' }),
                              ]),
                            )(input),
                          ),
                        ),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['new', 'old'].includes(key)),
                    ),
                  ),
                )(input),
              ),
            ),
          ),
          deactivated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'A deactivated user group can be reactivated by passing this\nparameter as `false`.\n\nPassing `true` does nothing as user group is deactivated\nusing [`POST /user_groups/{user_group_id}/deactivate`](deactivate-user-group)\nendpoint.\n\n**Changes**: New in Zulip 11.0 (feature level 386).\n',
                jsonSchemaExamples: [false],
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_groups',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_deactivated_groups: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'Whether to include deactivated user groups in the response.\n\n**Changes**: In Zulip 10.0 (feature level 294), renamed\n`allow_deactivated` to `include_deactivated_groups`.\n\nNew in Zulip 10.0 (feature level 290). Previously, deactivated\nuser groups did not exist and thus would never be included in\nthe response.\n',
              jsonSchemaExamples: [true],
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_groups/:user_group_id/subgroups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_group_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direct_subgroup_only: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user_groups/:user_group_id/subgroups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_group_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          delete: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ).annotate({
              description: 'The list of user group IDs to be removed from the user group.\n',
              jsonSchemaExamples: [[10]],
            }),
          ),
          add: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ).annotate({
              description: 'The list of user group IDs to be added to the user group.\n',
              jsonSchemaExamples: [[10]],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_groups/:user_group_id/members/:user_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_group_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          user_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direct_member_only: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user_groups/:user_group_id/deactivate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_group_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
