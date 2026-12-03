import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TopicsPolicySchema } from '../components'

export const streamsHandler = new Hono()
  .get(
    '/streams/:stream_id/members',
    sValidator(
      'param',
      type({
        stream_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/streams',
    sValidator(
      'query',
      type({
        'include_public?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_web_public?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_subscribed?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'exclude_archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_all_active?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_default?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_owner_subscribed?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_can_access_content?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/streams/:stream_id',
    sValidator(
      'param',
      type({
        stream_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/streams/:stream_id',
    sValidator(
      'param',
      type({
        stream_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/streams/:stream_id',
    sValidator(
      'param',
      type({
        stream_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'form',
      type({
        'description?': type('string').describe(
          'The new [description](/help/change-the-channel-description) for\nthe channel, in [Zulip-flavored Markdown](/help/format-your-message-using-markdown) format.\n\nClients should use the `max_stream_description_length` returned\nby the [`POST /register`](/api/register-queue) endpoint to\ndetermine the maximum channel description length.\n\n**Changes**: Removed unnecessary JSON-encoding of this parameter in\nZulip 4.0 (feature level 64).\n',
        ),
        'new_name?': type('string').describe(
          'The new name for the channel.\n\nClients should use the `max_stream_name_length` returned by the\n[`POST /register`](/api/register-queue) endpoint to determine\nthe maximum channel name length.\n\n**Changes**: Removed unnecessary JSON-encoding of this parameter in\nZulip 4.0 (feature level 64).\n',
        ),
        'is_private?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Change whether the channel is a private channel.\n'),
        'is_web_public?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "Change whether the channel is a web-public channel.\n\nNote that creating web-public channels requires the\n`WEB_PUBLIC_STREAMS_ENABLED` [server setting][server-settings]\nto be enabled on the Zulip server in question, the organization\nto have enabled the `enable_spectator_access` realm setting, and\nthe current use to have permission under the organization's\n`can_create_web_public_channel_group` realm setting.\n\n[server-settings]: https://zulip.readthedocs.io/en/stable/production/settings.html\n\n**Changes**: New in Zulip 5.0 (feature level 98).\n",
          ),
        'history_public_to_subscribers?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "Whether the channel's message history should be available to\nnewly subscribed members, or users can only access messages\nthey actually received while subscribed to the channel.\n\nCorresponds to the shared history option for\n[private channels](/help/channel-permissions#private-channels).\n\nIt's an error for this parameter to be false for a public or\nweb-public channel and when is_private is false.\n\nThis can only be `false` if `can_create_topic_group` for the channel\nis the `role:everyone` [system group][system-groups].\n\n**Changes**: Before Zulip 6.0 (feature level 136), `history_public_to_subscribers`\nwas silently ignored unless the request also contained either `is_private` or\n`is_web_public`.\n\n[system-groups]: /api/group-setting-values#system-groups\n",
          ),
        'is_default_stream?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Add or remove the channel as a [default channel][default-channel]\nfor new users joining the organization.\n\n[default-channel]: /help/set-default-channels-for-new-users\n\n**Changes**: New in Zulip 8.0 (feature level 200). Previously, default channel status\ncould only be changed using the [dedicated API endpoint](/api/add-default-stream).\n',
          ),
        'message_retention_days?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'Number of days that messages sent to this channel will be stored\nbefore being automatically deleted by the [message retention\npolicy](/help/message-retention-policy). Two special string format\nvalues are supported:\n\n- `"realm_default"`: Return to the organization-level setting.\n- `"unlimited"`: Retain messages forever.\n\n**Changes**: Prior to Zulip 5.0 (feature level 91), retaining\nmessages forever was encoded using `"forever"` instead of\n`"unlimited"`.\n\nNew in Zulip 3.0 (feature level 17).\n',
          ),
        'default_push_notifications?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "Whether mobile push notifications will be enabled by default when a\nuser first subscribes to this channel, potentially overriding the\nuser's [default mobile notification\nsetting](/help/channel-notifications#configure-default-notifications-for-all-channels)\nfor channel messages.\n\nBecause this default is applied only the first time a user\nsubscribes, unsubscribing and resubscribing a user does not reset\ntheir preference to this channel default.\n\nOnly organization administrators can set or modify this value.\n\n**Changes**: New in Zulip 13.0 (feature level 507).\n",
          ),
        'is_archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'A boolean indicating whether the channel is\n[archived](/help/archive-a-channel) or\nunarchived. Currently only allows unarchiving\npreviously archived channels.\n\n**Changes**: New in Zulip 11.0 (feature level 388).\n',
          ),
        'folder_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          )
            .or('null')
            .describe(
              'ID of the new [channel folder](/help/channel-folders) to which the\nchannel should belong.\n\nA `null` value indicates the user wants to remove the channel from its\ncurrent channel folder.\n\n**Changes**: New in Zulip 11.0 (feature level 389).\n',
            ),
        ),
        'topics_policy?': TopicsPolicySchema,
        'can_add_subscribers_group?': type(
          type('unknown').describe(
            'The set of users who have permission to add subscribers to this\nchannel expressed as an [update to a group-setting\nvalue][update-group-setting].\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n\nUsers who can administer the channel or have similar realm-level\npermissions can add subscribers to a public channel regardless\nof the value of this setting.\n\nUsers in this group need not be subscribed to a private channel to\nadd subscribers to it.\n\nNote that a user must [have content access](/help/channel-permissions)\nto a channel and permission to administer the channel in order to\nmodify this setting.\n\n**Changes**: New in Zulip 10.0 (feature level 342). Previously, there was no\nchannel-level setting for this permission.\n',
          ),
        ).and(
          type({
            new: type(
              type('unknown').describe(
                'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
              ),
            ).and(
              type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .describe(
                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                    ),
                  type({
                    'direct_members?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                      ),
                    'direct_subgroups?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                      ),
                    '+': 'reject',
                  }).describe('An object with these fields:\n'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
            ),
            'old?': type(
              type('unknown').describe(
                'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
              ),
            ).and(
              type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .describe(
                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                    ),
                  type({
                    'direct_members?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                      ),
                    'direct_subgroups?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                      ),
                    '+': 'reject',
                  }).describe('An object with these fields:\n'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
            ),
            '+': 'reject',
          }),
        ),
        'can_remove_subscribers_group?': type(
          type('unknown').describe(
            'The set of users who have permission to unsubscribe others from this\nchannel expressed as an [update to a group-setting value][update-group-setting].\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n\nOrganization administrators can unsubscribe others from a channel as though\nthey were in this group without being explicitly listed here.\n\nNote that a user must have metadata access to a channel and permission\nto administer the channel in order to modify this setting.\n\n**Changes**: Prior to Zulip 10.0 (feature level 349), channel administrators\ncould not unsubscribe other users if they were not an organization\nadministrator or part of `can_remove_subscribers_group`. Realm administrators\nwere not allowed to unsubscribe other users from a private channel if they\nwere not subscribed to that channel.\n\nPrior to Zulip 10.0 (feature level 320), this value was always the integer\nID of a system group.\n\nBefore Zulip 8.0 (feature level 197), the `can_remove_subscribers_group`\nsetting was named `can_remove_subscribers_group_id`.\n\nNew in Zulip 7.0 (feature level 161).\n',
          ),
        ).and(
          type({
            new: type(
              type('unknown').describe(
                'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
              ),
            ).and(
              type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .describe(
                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                    ),
                  type({
                    'direct_members?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                      ),
                    'direct_subgroups?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                      ),
                    '+': 'reject',
                  }).describe('An object with these fields:\n'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
            ),
            'old?': type(
              type('unknown').describe(
                'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
              ),
            ).and(
              type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .describe(
                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                    ),
                  type({
                    'direct_members?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                      ),
                    'direct_subgroups?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                      ),
                    '+': 'reject',
                  }).describe('An object with these fields:\n'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
            ),
            '+': 'reject',
          }),
        ),
        'can_administer_channel_group?': type(
          type('unknown').describe(
            'The set of users who have permission to administer this channel\nexpressed as an [update to a group-setting value][update-group-setting].\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n\nOrganization administrators can administer every channel as though they were\nin this group without being explicitly listed here.\n\nNote that a user must [have content access](/help/channel-permissions) to a\nchannel in order to add other subscribers to the channel.\n\n**Changes**: Prior to Zulip 10.0 (feature level 349) a user needed to\n[have content access](/help/channel-permissions) to a channel in order\nto modify it. The exception to this rule was that organization\nadministrators can edit channel names and descriptions without having\nfull access to the channel.\n\nNew in Zulip 10.0 (feature level 325). Prior to this\nchange, the permission to administer channels was limited to realm\nadministrators.\n',
          ),
        ).and(
          type({
            new: type(
              type('unknown').describe(
                'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
              ),
            ).and(
              type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .describe(
                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                    ),
                  type({
                    'direct_members?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                      ),
                    'direct_subgroups?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                      ),
                    '+': 'reject',
                  }).describe('An object with these fields:\n'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
            ),
            'old?': type(
              type('unknown').describe(
                'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
              ),
            ).and(
              type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .describe(
                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                    ),
                  type({
                    'direct_members?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                      ),
                    'direct_subgroups?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                      ),
                    '+': 'reject',
                  }).describe('An object with these fields:\n'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
            ),
            '+': 'reject',
          }),
        ),
        'can_delete_any_message_group?': type(
          type('unknown').describe(
            'The set of users who have permission to delete any message in the channel\nexpressed as an [update to a group-setting value][update-group-setting].\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n\nNote that a user must [have content access](/help/channel-permissions) to a\nchannel in order to delete any message in the channel.\n\nUsers present in the organization-level `can_delete_any_message_group` setting\ncan always delete any message in the channel if they\n[have content access](/help/channel-permissions) to that channel.\n\n**Changes**: New in Zulip 11.0 (feature level 407). Prior to this\nchange, only the users in `can_delete_any_message_group` were able\ndelete any message in the organization.\n',
          ),
        ).and(
          type({
            new: type(
              type('unknown').describe(
                'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
              ),
            ).and(
              type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .describe(
                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                    ),
                  type({
                    'direct_members?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                      ),
                    'direct_subgroups?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                      ),
                    '+': 'reject',
                  }).describe('An object with these fields:\n'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
            ),
            'old?': type(
              type('unknown').describe(
                'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
              ),
            ).and(
              type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .describe(
                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                    ),
                  type({
                    'direct_members?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                      ),
                    'direct_subgroups?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                      ),
                    '+': 'reject',
                  }).describe('An object with these fields:\n'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
            ),
            '+': 'reject',
          }),
        ),
        'can_delete_own_message_group?': type(
          type('unknown').describe(
            'The set of users who have permission to delete the messages that they have\nsent in the channel expressed as an [update to a group-setting value][update-group-setting].\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n\nNote that a user must [have content access](/help/channel-permissions) to a\nchannel in order to delete their own message in the channel.\n\nUsers with permission to delete any message in the channel\nand users present in the organization-level `can_delete_own_message_group` setting\ncan always delete their own messages in the channel if they\n[have content access](/help/channel-permissions) to that channel.\n\n**Changes**: New in Zulip 11.0 (feature level 407). Prior to this\nchange, only the users in the organization-level `can_delete_any_message_group`\nand `can_delete_own_message_group` settings were able delete their own messages in\nthe organization.\n',
          ),
        ).and(
          type({
            new: type(
              type('unknown').describe(
                'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
              ),
            ).and(
              type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .describe(
                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                    ),
                  type({
                    'direct_members?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                      ),
                    'direct_subgroups?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                      ),
                    '+': 'reject',
                  }).describe('An object with these fields:\n'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
            ),
            'old?': type(
              type('unknown').describe(
                'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
              ),
            ).and(
              type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .describe(
                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                    ),
                  type({
                    'direct_members?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                      ),
                    'direct_subgroups?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                      ),
                    '+': 'reject',
                  }).describe('An object with these fields:\n'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
            ),
            '+': 'reject',
          }),
        ),
        'can_move_messages_out_of_channel_group?': type(
          type('unknown').describe(
            'The set of users who have permission to move messages out of this channel\nexpressed as an [update to a group-setting value][update-group-setting].\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n\nNote that a user must [have content access](/help/channel-permissions) to a\nchannel in order to move messages out of the channel.\n\nChannel administrators and users present in the organization-level\n`can_move_messages_between_channels_group` setting can always move messages\nout of the channel if they [have content access](/help/channel-permissions) to\nthe channel.\n\n**Changes**: New in Zulip 11.0 (feature level 396). Prior to this\nchange, only the users in `can_move_messages_between_channels_group` were able\nmove messages between channels.\n',
          ),
        ).and(
          type({
            new: type(
              type('unknown').describe(
                'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
              ),
            ).and(
              type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .describe(
                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                    ),
                  type({
                    'direct_members?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                      ),
                    'direct_subgroups?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                      ),
                    '+': 'reject',
                  }).describe('An object with these fields:\n'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
            ),
            'old?': type(
              type('unknown').describe(
                'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
              ),
            ).and(
              type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .describe(
                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                    ),
                  type({
                    'direct_members?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                      ),
                    'direct_subgroups?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                      ),
                    '+': 'reject',
                  }).describe('An object with these fields:\n'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
            ),
            '+': 'reject',
          }),
        ),
        'can_move_messages_within_channel_group?': type(
          type('unknown').describe(
            'The set of users who have permission to move messages within this channel\nexpressed as an [update to a group-setting value][update-group-setting].\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n\nNote that a user must [have content access](/help/channel-permissions) to a\nchannel in order to move messages within the channel.\n\nChannel administrators and users present in the organization-level\n`can_move_messages_between_topics_group` setting can always move messages\nwithin the channel if they [have content access](/help/channel-permissions) to\nthe channel.\n\n**Changes**: New in Zulip 11.0 (feature level 396). Prior to this\nchange, only the users in `can_move_messages_between_topics_group` were able\nmove messages between topics of a channel.\n',
          ),
        ).and(
          type({
            new: type(
              type('unknown').describe(
                'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
              ),
            ).and(
              type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .describe(
                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                    ),
                  type({
                    'direct_members?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                      ),
                    'direct_subgroups?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                      ),
                    '+': 'reject',
                  }).describe('An object with these fields:\n'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
            ),
            'old?': type(
              type('unknown').describe(
                'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
              ),
            ).and(
              type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .describe(
                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                    ),
                  type({
                    'direct_members?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                      ),
                    'direct_subgroups?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                      ),
                    '+': 'reject',
                  }).describe('An object with these fields:\n'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
            ),
            '+': 'reject',
          }),
        ),
        'can_send_message_group?': type(
          type('unknown').describe(
            'The set of users who have permission to post in this channel\nexpressed as an [update to a group-setting value][update-group-setting].\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n\nNote that a user must have metadata access to a channel and permission\nto administer the channel in order to modify this setting.\n\nNote that using this permission to send a message to a new topic requires\nalso having permission to create new topics in the channel.\n\n**Changes**: New in Zulip 10.0 (feature level 333). Previously\n`stream_post_policy` field used to control the permission to\npost in the channel.\n',
          ),
        ).and(
          type({
            new: type(
              type('unknown').describe(
                'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
              ),
            ).and(
              type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .describe(
                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                    ),
                  type({
                    'direct_members?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                      ),
                    'direct_subgroups?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                      ),
                    '+': 'reject',
                  }).describe('An object with these fields:\n'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
            ),
            'old?': type(
              type('unknown').describe(
                'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
              ),
            ).and(
              type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .describe(
                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                    ),
                  type({
                    'direct_members?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                      ),
                    'direct_subgroups?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                      ),
                    '+': 'reject',
                  }).describe('An object with these fields:\n'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
            ),
            '+': 'reject',
          }),
        ),
        'can_subscribe_group?': type(
          type('unknown').describe(
            'The set of users who have permission to subscribe themselves to this channel\nexpressed as an [update to a group-setting value][update-group-setting].\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n\nEveryone, excluding guests, can subscribe to any public channel\nirrespective of this setting.\n\nUsers in this group can subscribe to a private channel as well.\n\nNote that a user must [have content access](/help/channel-permissions)\nto a channel and permission to administer the channel in order to\nmodify this setting.\n\n**Changes**: New in Zulip 10.0 (feature level 357).\n',
          ),
        ).and(
          type({
            new: type(
              type('unknown').describe(
                'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
              ),
            ).and(
              type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .describe(
                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                    ),
                  type({
                    'direct_members?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                      ),
                    'direct_subgroups?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                      ),
                    '+': 'reject',
                  }).describe('An object with these fields:\n'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
            ),
            'old?': type(
              type('unknown').describe(
                'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
              ),
            ).and(
              type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .describe(
                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                    ),
                  type({
                    'direct_members?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                      ),
                    'direct_subgroups?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                      ),
                    '+': 'reject',
                  }).describe('An object with these fields:\n'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
            ),
            '+': 'reject',
          }),
        ),
        'can_resolve_topics_group?': type(
          type('unknown').describe(
            'The set of users who have permission to resolve topics in this channel\nexpressed as an [update to a group-setting value][update-group-setting].\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n\nUsers who have similar realm-level permissions can resolve topics\nin a channel regardless of the value of this setting.\n\n**Changes**: New in Zulip 11.0 (feature level 402).\n',
          ),
        ).and(
          type({
            new: type(
              type('unknown').describe(
                'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
              ),
            ).and(
              type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .describe(
                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                    ),
                  type({
                    'direct_members?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                      ),
                    'direct_subgroups?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                      ),
                    '+': 'reject',
                  }).describe('An object with these fields:\n'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
            ),
            'old?': type(
              type('unknown').describe(
                'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
              ),
            ).and(
              type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .describe(
                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                    ),
                  type({
                    'direct_members?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                      ),
                    'direct_subgroups?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                      ),
                    '+': 'reject',
                  }).describe('An object with these fields:\n'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
            ),
            '+': 'reject',
          }),
        ),
        'can_create_topic_group?': type(
          type('unknown').describe(
            'The set of users who have permission to create new topics in this channel\nexpressed as an [update to a group-setting value][update-group-setting].\n\nNote that using this permission requires also having permission to send\nmessages in the channel.\n\nFor [private channels with protected history](/help/channel-permissions#private-channels),\nthis setting can only be set to `role:everyone` [system group][system-groups].\n\n**Changes**: New in Zulip 12.0 (feature level 441). Previously, if you\ncould send messages in a channel, you could create topics in the channel.\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n',
          ),
        ).and(
          type({
            new: type(
              type('unknown').describe(
                'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
              ),
            ).and(
              type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .describe(
                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                    ),
                  type({
                    'direct_members?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                      ),
                    'direct_subgroups?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                      ),
                    '+': 'reject',
                  }).describe('An object with these fields:\n'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
            ),
            'old?': type(
              type('unknown').describe(
                'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
              ),
            ).and(
              type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .describe(
                      'The ID of the [user group](/help/user-groups) with this permission.\n',
                    ),
                  type({
                    'direct_members?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                      ),
                    'direct_subgroups?': type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).array(),
                      )
                      .describe(
                        'The list of IDs of the groups in the collection of users with this permission.\n',
                      ),
                    '+': 'reject',
                  }).describe('An object with these fields:\n'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
            ),
            '+': 'reject',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/streams/:stream_id/email_address',
    sValidator(
      'param',
      type({
        stream_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'sender_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/streams/:stream_id/delete_topic',
    sValidator(
      'param',
      type({
        stream_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'form',
      type({
        topic_name: type('string').describe(
          'The name of the topic to delete.\n\nNote: When the value of `realm_empty_topic_display_name` found in\nthe [POST /register](/api/register-queue) response is used for this\nparameter, it is interpreted as an empty string.\n\n**Changes**: Before Zulip 10.0 (feature level 334), empty string\nwas not a valid topic name for channel messages.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
