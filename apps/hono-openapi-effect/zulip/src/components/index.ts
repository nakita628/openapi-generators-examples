import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const IgnoredParametersUnsupportedSchema = Schema.Array(Schema.String)
  .annotate({
    description:
      'An array of any parameters sent in the request that are not\nsupported by the endpoint.\n\nSee [error handling](/api/rest-error-handling#ignored-parameters) documentation\nfor details on this and its change history.\n',
  })
  .annotate({ identifier: 'IgnoredParametersUnsupported' })

export type IgnoredParametersUnsupported = Schema.Schema.Type<
  typeof IgnoredParametersUnsupportedSchema
>

export const EventIdSchemaSchema = Schema.Number.check(Schema.isInt())
  .annotate({
    description:
      'The ID of the event. Events appear in increasing order but may not be consecutive.\n',
  })
  .annotate({ identifier: 'EventIdSchema' })

export type EventIdSchema = Schema.Schema.Type<typeof EventIdSchemaSchema>

export const EventTypeSchemaSchema = Schema.String.annotate({
  description:
    "The event's type, relevant both for client-side dispatch and server-side\nfiltering by event type in [POST /register](/api/register-queue).\n",
}).annotate({ identifier: 'EventTypeSchema' })

export type EventTypeSchema = Schema.Schema.Type<typeof EventTypeSchemaSchema>

export const AnchorSchema = Schema.String.annotate({ identifier: 'Anchor' })

export type Anchor = Schema.Schema.Type<typeof AnchorSchema>

export const AttachmentSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The unique ID for the attachment.\n',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Name of the uploaded file.\n' }),
    ),
    path_id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A representation of the path of the file within the\nrepository of user-uploaded files. If the `path_id` of a\nfile is `{realm_id}/ab/cdef/temp_file.py`, its URL will be:\n`{server_url}/user_uploads/{realm_id}/ab/cdef/temp_file.py`.\n',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Size of the file in bytes.\n' }),
    ),
    create_time: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Time when the attachment was uploaded as a UNIX timestamp.\n\n**Changes**: Before Zulip 12.0 (feature level 443), this value\nwas milliseconds since the epoch, not seconds.\n\nChanged in Zulip 3.0 (feature level 22). This field was\npreviously a floating point number.\n',
      }),
    ),
    message_ids: Schema.optionalKey(
      Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'Array containing the IDs of messages that reference this\n[uploaded file](/api/upload-file). This includes messages\nsent by any user in the Zulip organization who sent a\nmessage containing a link to the uploaded file.\n\n**Changes**: In Zulip 12.0 (feature level 472), this\nreplaced the previous `messages` field, which was an array\nof objects containing both `id` and `date_sent` properties.\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'name', 'path_id', 'size', 'create_time', 'message_ids'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Dictionary containing details of a file uploaded by a user.\n' })
  .annotate({ identifier: 'Attachment' })

export type Attachment = Schema.Schema.Type<typeof AttachmentSchema>

export const DefaultPushNotificationsSchema = Schema.Boolean.annotate({
  description:
    "Whether mobile push notifications will be enabled by default when a\nuser first subscribes to this channel, potentially overriding the\nuser's [default mobile notification\nsetting](/help/channel-notifications#configure-default-notifications-for-all-channels)\nfor channel messages.\n\nBecause this default is applied only the first time a user\nsubscribes, unsubscribing and resubscribing a user does not reset\ntheir preference to this channel default.\n\nOnly organization administrators can set or modify this value.\n\n**Changes**: New in Zulip 13.0 (feature level 507).\n",
  jsonSchemaExamples: [true],
}).annotate({ identifier: 'DefaultPushNotifications' })

export type DefaultPushNotifications = Schema.Schema.Type<typeof DefaultPushNotificationsSchema>

export const TopicsPolicySchema = Schema.Literals([
  'inherit',
  'allow_empty_topic',
  'disable_empty_topic',
  'empty_topic_only',
])
  .annotate({
    description:
      'Whether [named topics](/help/introduction-to-topics) and the empty\ntopic (i.e., ["general chat" topic](/help/general-chat-topic))\nare enabled in this channel.\n\n- `"inherit"`: Messages can be sent to named topics in this channel,\n  and the [organization-level `realm_topics_policy`][realm-topics-policy]\n  is used for whether messages can be sent to the empty topic in this\n  channel.\n- `"allow_empty_topic"`: Messages can be sent to both named topics and\n  the empty topic in this channel.\n- `"disable_empty_topic"`: Messages can be sent to named topics in this\n  channel, but the empty topic is disabled.\n- `"empty_topic_only"`: Messages can be sent to the empty topic in this\n  channel, but named topics are disabled. See ["general chat"\n  channels](/help/general-chat-channels).\n\nThe `"empty_topic_only"` policy can only be set if all existing messages\nin the channel are already in the empty topic.\n\nWhen creating a new channel, if the `topics_policy` is not specified, the\n`"inherit"` option will be set.\n\n**Changes**: In Zulip 11.0 (feature level 404), the `"empty_topic_only"`\noption was added.\n\nNew in Zulip 11.0 (feature level 392).\n\n[realm-topics-policy]: /help/require-topics#set-the-default-general-chat-topic-configuration\n',
    jsonSchemaExamples: ['inherit'],
  })
  .annotate({ identifier: 'TopicsPolicy' })

export type TopicsPolicy = Schema.Schema.Type<typeof TopicsPolicySchema>

export const FolderIdSchema = Schema.NullOr(Schema.Number.check(Schema.isInt()))
  .annotate({
    description:
      'The ID of the folder to which the channel belongs.\n\nIs `null` if channel does not belong to any folder.\n\n**Changes**: New in Zulip 11.0 (feature level 389).\n',
  })
  .annotate({ identifier: 'FolderId' })

export type FolderId = Schema.Schema.Type<typeof FolderIdSchema>

export const GroupSettingValueSchema = Schema.Union([
  Schema.Number.check(Schema.isInt()).annotate({
    description: 'The ID of the [user group](/help/user-groups) with this permission.\n',
  }),
  Schema.StructWithRest(
    Schema.Struct({
      direct_members: Schema.optionalKey(
        Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
          description:
            'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
        }),
      ),
      direct_subgroups: Schema.optionalKey(
        Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
          description:
            'The list of IDs of the groups in the collection of users with this permission.\n',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['direct_members', 'direct_subgroups'].includes(key)),
      ),
    )
    .annotate({ description: 'An object with these fields:\n' }),
]).annotate({ identifier: 'GroupSettingValue' })

export type GroupSettingValue = Schema.Schema.Type<typeof GroupSettingValueSchema>

export const ChannelCanAddSubscribersGroupSchema = (() => {
  const M0 = GroupSettingValueSchema
  const M1 = Schema.Unknown.annotate({
    description:
      'A [group-setting value][setting-values] defining the set of users\nwho have permission to add subscribers to this channel.\n\nUsers who can administer the channel or have similar realm-level\npermissions can add subscribers to a public channel regardless\nof the value of this setting.\n\nUsers in this group need not be subscribed to a private channel to\nadd subscribers to it.\n\nNote that a user must [have content access](/help/channel-permissions)\nto a channel and permission to administer the channel in order to\nmodify this setting.\n\n**Changes**: New in Zulip 10.0 (feature level 342). Previously, there was no\nchannel-level setting for this permission.\n\n[setting-values]: /api/group-setting-values\n',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ChannelCanAddSubscribersGroup' })

export type ChannelCanAddSubscribersGroup = Schema.Schema.Type<
  typeof ChannelCanAddSubscribersGroupSchema
>

export const CanRemoveSubscribersGroupSchema = (() => {
  const M0 = GroupSettingValueSchema
  const M1 = Schema.Unknown.annotate({
    description:
      'A [group-setting value][setting-values] defining the set of users\nwho have permission to remove subscribers from this channel.\n\nOrganization administrators can unsubscribe others from a channel as though\nthey were in this group without being explicitly listed here.\n\nNote that a user must have metadata access to a channel and permission\nto administer the channel in order to modify this setting.\n\n**Changes**: Prior to Zulip 10.0 (feature level 349), channel administrators\ncould not unsubscribe other users if they were not an organization\nadministrator or part of `can_remove_subscribers_group`. Realm administrators\nwere not allowed to unsubscribe other users from a private channel if they\nwere not subscribed to that channel.\n\nPrior to Zulip 10.0 (feature level 320), this value was always the integer\nID of a system group.\n\nBefore Zulip 8.0 (feature level 197), the `can_remove_subscribers_group`\nsetting was named `can_remove_subscribers_group_id`.\n\nNew in Zulip 6.0 (feature level 142).\n\n[setting-values]: /api/group-setting-values\n',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'CanRemoveSubscribersGroup' })

export type CanRemoveSubscribersGroup = Schema.Schema.Type<typeof CanRemoveSubscribersGroupSchema>

export const CanAdministerChannelGroupSchema = (() => {
  const M0 = GroupSettingValueSchema
  const M1 = Schema.Unknown.annotate({
    description:
      'A [group-setting value][setting-values] defining the set of users\nwho have permission to administer this channel.\n\nOrganization administrators can administer every channel as though they were\nin this group without being explicitly listed here.\n\nNote that a user must have metadata access to a channel and permission\nto administer the channel in order to modify this setting.\n\n**Changes**: Prior to Zulip 10.0 (feature level 349) a user needed to\n[have content access](/help/channel-permissions) to a channel in\norder to modify it. The exception to this rule was that organization\nadministrators can edit channel names and descriptions without\nhaving full access to the channel.\n\nNew in Zulip 10.0 (feature level 325). Prior to this\nchange, the permission to administer channels was limited to realm\nadministrators.\n\n[setting-values]: /api/group-setting-values\n',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'CanAdministerChannelGroup' })

export type CanAdministerChannelGroup = Schema.Schema.Type<typeof CanAdministerChannelGroupSchema>

export const CanDeleteAnyMessageGroupSchema = (() => {
  const M0 = GroupSettingValueSchema
  const M1 = Schema.Unknown.annotate({
    description:
      'A [group-setting value][setting-values] defining the set of users\nwho have permission to delete any message in the channel.\n\nNote that a user must [have content access](/help/channel-permissions) to a\nchannel in order to delete any message in the channel.\n\nUsers present in the organization-level `can_delete_any_message_group`\nsetting can always delete any message in the channel if they\n[have content access](/help/channel-permissions) to that channel.\n\n**Changes**: New in Zulip 11.0 (feature level 407). Prior to this\nchange, only the users in `can_delete_any_message_group` were able\ndelete any message in the organization.\n\n[setting-values]: /api/group-setting-values\n',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'CanDeleteAnyMessageGroup' })

export type CanDeleteAnyMessageGroup = Schema.Schema.Type<typeof CanDeleteAnyMessageGroupSchema>

export const CanDeleteOwnMessageGroupSchema = (() => {
  const M0 = GroupSettingValueSchema
  const M1 = Schema.Unknown.annotate({
    description:
      'A [group-setting value][setting-values] defining the set of users\nwho have permission to delete the messages that they have sent in the channel.\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n\nNote that a user must [have content access](/help/channel-permissions) to a\nchannel in order to delete their own message in the channel.\n\nUsers with permission to delete any message in the channel\nand users present in the organization-level `can_delete_own_message_group` setting\ncan always delete their own messages in the channel if they\n[have content access](/help/channel-permissions) to that channel.\n\n**Changes**: New in Zulip 11.0 (feature level 407). Prior to this\nchange, only the users in the organization-level `can_delete_any_message_group`\nand `can_delete_own_message_group` settings were able delete their own messages in\nthe organization.\n\n[setting-values]: /api/group-setting-values\n',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'CanDeleteOwnMessageGroup' })

export type CanDeleteOwnMessageGroup = Schema.Schema.Type<typeof CanDeleteOwnMessageGroupSchema>

export const CanMoveMessagesOutOfChannelGroupSchema = (() => {
  const M0 = GroupSettingValueSchema
  const M1 = Schema.Unknown.annotate({
    description:
      'A [group-setting value][setting-values] defining the set of users\nwho have permission to move messages out of this channel.\n\nNote that a user must [have content access](/help/channel-permissions) to a\nchannel in order to move messages out of the channel.\n\nChannel administrators and users present in the organization-level\n`can_move_messages_between_channels_group` setting can always move messages\nout of the channel if they [have content access](/help/channel-permissions) to\nthe channel.\n\n**Changes**: New in Zulip 11.0 (feature level 396). Prior to this\nchange, only the users in `can_move_messages_between_channels_group` were able\nmove messages between channels.\n\n[setting-values]: /api/group-setting-values\n',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'CanMoveMessagesOutOfChannelGroup' })

export type CanMoveMessagesOutOfChannelGroup = Schema.Schema.Type<
  typeof CanMoveMessagesOutOfChannelGroupSchema
>

export const CanMoveMessagesWithinChannelGroupSchema = (() => {
  const M0 = GroupSettingValueSchema
  const M1 = Schema.Unknown.annotate({
    description:
      'A [group-setting value][setting-values] defining the set of users\nwho have permission to move messages within this channel.\n\nNote that a user must [have content access](/help/channel-permissions) to a\nchannel in order to move messages within the channel.\n\nChannel administrators and users present in the organization-level\n`can_move_messages_between_topics_group` setting can always move messages\nwithin the channel if they [have content access](/help/channel-permissions) to\nthe channel.\n\n**Changes**: New in Zulip 11.0 (feature level 396). Prior to this\nchange, only the users in `can_move_messages_between_topics_group` were able\nmove messages between topics of a channel.\n\n[setting-values]: /api/group-setting-values\n',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'CanMoveMessagesWithinChannelGroup' })

export type CanMoveMessagesWithinChannelGroup = Schema.Schema.Type<
  typeof CanMoveMessagesWithinChannelGroupSchema
>

export const CanSendMessageGroupSchema = (() => {
  const M0 = GroupSettingValueSchema
  const M1 = Schema.Unknown.annotate({
    description:
      'A [group-setting value][setting-values] defining the set of users\nwho have permission to post in this channel.\n\nNote that a user must have metadata access to a channel and permission\nto administer the channel in order to modify this setting.\n\nNote that using this permission to send a message to a new topic requires\nalso having permission to create new topics in the channel.\n\n**Changes**: New in Zulip 10.0 (feature level 333). Previously\n`stream_post_policy` field used to control the permission to\npost in the channel.\n\n[setting-values]: /api/group-setting-values\n',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'CanSendMessageGroup' })

export type CanSendMessageGroup = Schema.Schema.Type<typeof CanSendMessageGroupSchema>

export const CanSubscribeGroupSchema = (() => {
  const M0 = GroupSettingValueSchema
  const M1 = Schema.Unknown.annotate({
    description:
      'A [group-setting value][setting-values] defining the set of users\nwho have permission to subscribe themselves to this channel.\n\nEveryone, excluding guests, can subscribe to any public channel\nirrespective of this setting.\n\nUsers in this group can subscribe to a private channel as well.\n\nNote that a user must [have content access](/help/channel-permissions)\nto a channel and permission to administer the channel in order to\nmodify this setting.\n\n**Changes**: New in Zulip 10.0 (feature level 357).\n\n[setting-values]: /api/group-setting-values\n',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'CanSubscribeGroup' })

export type CanSubscribeGroup = Schema.Schema.Type<typeof CanSubscribeGroupSchema>

export const CanResolveTopicsGroupSchema = (() => {
  const M0 = GroupSettingValueSchema
  const M1 = Schema.Unknown.annotate({
    description:
      'A [group-setting value][setting-values] defining the set of users\nwho have permission to resolve topics in the channel.\n\nUsers who have similar realm-level permissions can resolve topics\nin a channel regardless of the value of this setting.\n\n**Changes**: New in Zulip 11.0 (feature level 402).\n\n[setting-values]: /api/group-setting-values\n',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'CanResolveTopicsGroup' })

export type CanResolveTopicsGroup = Schema.Schema.Type<typeof CanResolveTopicsGroupSchema>

export const CanCreateTopicGroupSchema = (() => {
  const M0 = GroupSettingValueSchema
  const M1 = Schema.Unknown.annotate({
    description:
      'A [group-setting value][setting-values] defining the set of users\nwho have permission to create a new topic in this channel.\n\nNote that using this permission requires also having permission to\nsend messages in the channel.\n\nNote that this must be the `role:everyone` [system group][system-groups]\nfor [private channels with protected history][private-channels].\n\n**Changes**: New in Zulip 12.0 (feature level 441). Previously,\nif you could send messages in a channel, you could create topics in\nthe channel.\n\n[setting-values]: /api/group-setting-values\n[private-channels]: /help/channel-permissions/#private-channels\n[system-groups]: /api/group-setting-values#system-groups\n',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'CanCreateTopicGroup' })

export type CanCreateTopicGroup = Schema.Schema.Type<typeof CanCreateTopicGroupSchema>

export const BasicChannelBaseSchema = Schema.Struct({
  stream_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The unique ID of the channel.\n',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the channel.\n' })),
  is_archived: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A boolean indicating whether the channel is [archived](/help/archive-a-channel).\n\n**Changes**: New in Zulip 10.0 (feature level 315).\nPreviously, this endpoint never returned archived channels.\n',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The short description of the channel in [Zulip-flavored Markdown](/help/format-your-message-using-markdown) format,\nintended to be used to prepopulate UI for editing a channel's\ndescription.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n",
    }),
  ),
  date_created: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The UNIX timestamp for when the channel was created, in UTC seconds.\n\n**Changes**: New in Zulip 4.0 (feature level 30).\n',
    }),
  ),
  creator_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The ID of the user who created this channel.\n\nA `null` value means the channel has no recorded creator, which is often\nbecause the channel is very old, was created during realm creation or\nbecause it was created via a data import tool or [management command][management-commands].\n\n**Changes**: New in Zulip 9.0 (feature level 254).\n\n[management-commands]: https://zulip.readthedocs.io/en/latest/production/management-commands.html\n',
    }),
  ),
  invite_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Specifies whether the channel is private or not.\nOnly people who have been invited can access a private channel.\n',
    }),
  ),
  rendered_description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The short description of the channel rendered as HTML, intended to\nbe used when displaying the channel description in a UI.\n\nOne should use the standard Zulip rendered_markdown CSS when\ndisplaying this content so that emoji, LaTeX, and other syntax\nwork correctly. And any client-side security logic for\nuser-generated message content should be applied when displaying\nthis HTML as though it were the body of a Zulip message.\n',
    }),
  ),
  is_web_public: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the channel has been configured to allow unauthenticated\naccess to its message history from the web.\n\n**Changes**: New in Zulip 2.1.0.\n',
    }),
  ),
  stream_post_policy: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'A deprecated representation of a superset of the users who\nhave permission to post messages to the channel available\nfor backwards-compatibility. Clients should use\n`can_send_message_group` instead.\n\nIt is an enum with the following possible values, corresponding\nto roles/system groups:\n\n- 1 = Any user can post.\n- 2 = Only administrators can post.\n- 3 = Only [full members][calc-full-member] can post.\n- 4 = Only moderators can post.\n\n**Changes**: Deprecated in Zulip 10.0 (feature level 333) and\nreplaced by `can_send_message_group`, which supports finer\nresolution of configurations, resulting in this property being\ninaccurate following that transition.\n\nNew in Zulip 3.0 (feature level 1), replacing the previous\n`is_announcement_only` boolean.\n\n[calc-full-member]: /api/roles-and-permissions#determining-if-a-user-is-a-full-member\n',
      jsonSchemaDeprecated: true,
    }),
  ),
  message_retention_days: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Number of days that messages sent to this channel will be stored\nbefore being automatically deleted by the [message retention\npolicy](/help/message-retention-policy). There are two special values:\n\n- `null`, the default, means the channel will inherit the organization\n  level setting.\n- `-1` encodes retaining messages in this channel forever.\n\n**Changes**: New in Zulip 3.0 (feature level 17).\n',
    }),
  ),
  default_push_notifications: Schema.optionalKey(DefaultPushNotificationsSchema),
  history_public_to_subscribers: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the history of the channel is public to its subscribers.\n\nCurrently always true for public channels (i.e. `"invite_only": false` implies\n`"history_public_to_subscribers": true`), but clients should not make that\nassumption, as we may change that behavior in the future.\n',
    }),
  ),
  topics_policy: Schema.optionalKey(TopicsPolicySchema),
  first_message_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The ID of the first message in the channel.\n\nIntended to help clients determine whether they need to display\nUI like the "show all topics" widget that would suggest the channel\nhas older history that can be accessed.\n\nIs `null` for channels with no message history.\n\n**Changes**: New in Zulip 2.1.0.\n',
    }),
  ),
  folder_id: Schema.optionalKey(FolderIdSchema),
  is_recently_active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the channel has recent message activity. Clients should use this to implement\n[hide inactive channels](/help/manage-inactive-channels) if\n`demote_inactive_streams` is enabled.\n\n**Changes**: New in Zulip 10.0 (feature level 323). Previously, clients implemented the\ndemote_inactive_streams from local message history, resulting in a choppy loading\nexperience.\n',
    }),
  ),
  is_announcement_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the given channel is announcement only or not.\n\n**Changes**: Deprecated in Zulip 3.0 (feature level 1). Clients\nshould use `stream_post_policy` instead.\n',
      jsonSchemaDeprecated: true,
    }),
  ),
  can_add_subscribers_group: Schema.optionalKey(ChannelCanAddSubscribersGroupSchema),
  can_remove_subscribers_group: Schema.optionalKey(CanRemoveSubscribersGroupSchema),
  can_administer_channel_group: Schema.optionalKey(CanAdministerChannelGroupSchema),
  can_delete_any_message_group: Schema.optionalKey(CanDeleteAnyMessageGroupSchema),
  can_delete_own_message_group: Schema.optionalKey(CanDeleteOwnMessageGroupSchema),
  can_move_messages_out_of_channel_group: Schema.optionalKey(
    CanMoveMessagesOutOfChannelGroupSchema,
  ),
  can_move_messages_within_channel_group: Schema.optionalKey(
    CanMoveMessagesWithinChannelGroupSchema,
  ),
  can_send_message_group: Schema.optionalKey(CanSendMessageGroupSchema),
  can_subscribe_group: Schema.optionalKey(CanSubscribeGroupSchema),
  can_resolve_topics_group: Schema.optionalKey(CanResolveTopicsGroupSchema),
  can_create_topic_group: Schema.optionalKey(CanCreateTopicGroupSchema),
  subscriber_count: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The total number of non-deactivated users (including bots) who\nare subscribed to the channel. Clients are responsible for updating\nthis value using `peer_add` and `peer_remove` events.\n\nThe server's internals cannot guarantee this value is correctly\nsynced with `peer_add` and `peer_remove` events for the channel. As\na result, if a (rare) race occurs between a change in the channel's\nsubscribers and fetching this value, it is possible for a client\nthat is correctly following the events protocol to end up with a\npermanently off-by-one error in the channel's subscriber count.\n\nClients are recommended to fetch full subscriber data for a channel\nin contexts where it is important to avoid this risk. The official\nweb application, for example, uses this field primarily while\nwaiting to fetch a given channel's full subscriber list from the\nserver.\n\n**Changes**: New in Zulip 11.0 (feature level 394).\n",
    }),
  ),
})
  .annotate({ description: 'Object containing basic details about the channel.\n' })
  .annotate({ identifier: 'BasicChannelBase' })

export type BasicChannelBase = Schema.Schema.Type<typeof BasicChannelBaseSchema>

export const BasicChannelSchema = (() => {
  const M0 = BasicChannelBaseSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      stream_id: Schema.Unknown,
      name: Schema.Unknown,
      is_archived: Schema.Unknown,
      description: Schema.Unknown,
      date_created: Schema.Unknown,
      creator_id: Schema.NullOr(Schema.Unknown),
      invite_only: Schema.Unknown,
      rendered_description: Schema.Unknown,
      is_web_public: Schema.Unknown,
      stream_post_policy: Schema.Unknown,
      message_retention_days: Schema.NullOr(Schema.Unknown),
      default_push_notifications: Schema.Unknown,
      history_public_to_subscribers: Schema.Unknown,
      topics_policy: Schema.optionalKey(Schema.Unknown),
      first_message_id: Schema.NullOr(Schema.Unknown),
      folder_id: Schema.NullOr(Schema.Unknown),
      is_recently_active: Schema.Unknown,
      is_announcement_only: Schema.Unknown,
      can_add_subscribers_group: Schema.optionalKey(Schema.Unknown),
      can_remove_subscribers_group: Schema.Unknown,
      can_administer_channel_group: Schema.optionalKey(Schema.Unknown),
      can_delete_any_message_group: Schema.optionalKey(Schema.Unknown),
      can_delete_own_message_group: Schema.optionalKey(Schema.Unknown),
      can_move_messages_out_of_channel_group: Schema.optionalKey(Schema.Unknown),
      can_move_messages_within_channel_group: Schema.optionalKey(Schema.Unknown),
      can_send_message_group: Schema.optionalKey(Schema.Unknown),
      can_subscribe_group: Schema.Unknown,
      can_resolve_topics_group: Schema.optionalKey(Schema.Unknown),
      can_create_topic_group: Schema.optionalKey(Schema.Unknown),
      subscriber_count: Schema.Unknown,
      stream_weekly_traffic: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'The average number of messages sent to the channel per week, as\nestimated based on recent weeks, rounded to the nearest integer.\n\nIf `null`, no information is provided on the average traffic.\nThis can be because the channel was recently created and there\nis insufficient data to make an estimate, or because the server\nwishes to omit this information for this client, this realm, or\nthis endpoint or type of event.\n\n**Changes**: New in Zulip 8.0 (feature level 199). Previously, this\nstatistic was available only in subscription objects.\n',
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'stream_id',
          'name',
          'is_archived',
          'description',
          'date_created',
          'creator_id',
          'invite_only',
          'rendered_description',
          'is_web_public',
          'stream_post_policy',
          'message_retention_days',
          'default_push_notifications',
          'history_public_to_subscribers',
          'topics_policy',
          'first_message_id',
          'folder_id',
          'is_recently_active',
          'is_announcement_only',
          'can_add_subscribers_group',
          'can_remove_subscribers_group',
          'can_administer_channel_group',
          'can_delete_any_message_group',
          'can_delete_own_message_group',
          'can_move_messages_out_of_channel_group',
          'can_move_messages_within_channel_group',
          'can_send_message_group',
          'can_subscribe_group',
          'can_resolve_topics_group',
          'can_create_topic_group',
          'subscriber_count',
          'stream_weekly_traffic',
        ].includes(key),
      ),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'BasicChannel' })

export type BasicChannel = Schema.Schema.Type<typeof BasicChannelSchema>

export const BotConfigurationSchema = Schema.Record(
  Schema.String,
  Schema.String.annotate({
    description: '`{config_key}`: Description/value of the configuration data key.\n',
  }),
)
  .annotate({
    description:
      'A dictionary of string key/value pairs, which describe the configuration\nfor the bot. These are usually details like API keys, and are unique to\nthe integration/bot. Can be an empty dictionary.\n',
  })
  .annotate({ identifier: 'BotConfiguration' })

export type BotConfiguration = Schema.Schema.Type<typeof BotConfigurationSchema>

export const BasicBotBaseSchema = Schema.Struct({
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The user ID of the bot.\n' }),
  ),
  default_sending_stream: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The default sending channel of the bot. If `null`, the bot doesn't\nhave a default sending channel.\n",
    }),
  ),
  default_events_register_stream: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The default channel for which the bot receives events/register data.\nIf `null`, the bot doesn't have such a default channel.\n",
    }),
  ),
  default_all_public_streams: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the bot can send messages to all channels by default.\n',
    }),
  ),
  services: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.StructWithRest(
          Schema.Struct({
            base_url: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The URL the outgoing webhook is configured to post to.\n',
              }),
            ),
            token: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A unique token that the third-party service can use to confirm\nthat the request is indeed coming from Zulip.\n',
              }),
            ),
            interface: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  "An integer indicating what format requests are posted in:\n\n- 1 = Zulip's native outgoing webhook format.\n- 2 = Emulate the Slack outgoing webhook format.\n",
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['base_url', 'token', 'interface'].includes(key)),
            ),
          )
          .annotate({ description: 'When the bot is an outgoing webhook.\n' }),
        Schema.StructWithRest(
          Schema.Struct({
            service_name: Schema.optionalKey(
              Schema.String.annotate({ description: 'The name of the bot.\n' }),
            ),
            config_data: Schema.optionalKey(BotConfigurationSchema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['service_name', 'config_data'].includes(key)),
            ),
          )
          .annotate({ description: 'When the bot is an embedded bot.\n' }),
      ]).annotate({
        description:
          'Object with extra configuration details for the bot. The fields in the\nobject depend on the type of bot.\n',
      }),
    ).annotate({
      description:
        'An array containing extra configuration fields only relevant for\noutgoing webhook bots and embedded bots. This is always a single-element\narray.\n\nWe consider this part of the Zulip API to be unstable; it is used only\nfor UI elements for administering bots and is likely to change.\n',
    }),
  ),
}).annotate({ identifier: 'BasicBotBase' })

export type BasicBotBase = Schema.Schema.Type<typeof BasicBotBaseSchema>

export const BasicBotSchema = (() => {
  const M0 = BasicBotBaseSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      user_id: Schema.optionalKey(Schema.Unknown),
      default_sending_stream: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
      default_events_register_stream: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
      default_all_public_streams: Schema.optionalKey(Schema.Unknown),
      services: Schema.optionalKey(Schema.Unknown),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'user_id',
          'default_sending_stream',
          'default_events_register_stream',
          'default_all_public_streams',
          'services',
        ].includes(key),
      ),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'BasicBot' })

export type BasicBot = Schema.Schema.Type<typeof BasicBotSchema>

export const BotSchema = (() => {
  const M0 = BasicBotBaseSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      user_id: Schema.optionalKey(Schema.Unknown),
      default_sending_stream: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
      default_events_register_stream: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
      default_all_public_streams: Schema.optionalKey(Schema.Unknown),
      services: Schema.optionalKey(Schema.Unknown),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'user_id',
            'default_sending_stream',
            'default_events_register_stream',
            'default_all_public_streams',
            'services',
          ].includes(key),
        ),
      ),
    )
    .annotate({
      description:
        'Object containing details of a bot.\n\n**Changes**: Removed `avatar_url`, `bot_type`, `email`,\n`full_name`, `is_active` and `owner_id` fields from the\ndictionary in Zulip 12.0 (feature level 474). Clients\ncan get all these data from the corresponding user object.\n\nRemoved `api_key` field from the dictionary in\nZulip 12.0 (feature level 474). Clients now use\n[`GET /bots/{bot_id}/api_key`](/api/get-bot-api-key) to get\napi key for the bot.\n',
    })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'Bot' })

export type Bot = Schema.Schema.Type<typeof BotSchema>

export const WebhookConfigOptionSchema = Schema.Array(
  Schema.StructWithRest(
    Schema.Struct({
      key: Schema.optionalKey(
        Schema.String.annotate({ description: 'A key for the configuration option.\n' }),
      ),
      label: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A human-readable label of the configuration option.\n',
        }),
      ),
      validator: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The name of the validator function for the configuration\noption.\n',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['key', 'label', 'validator'].includes(key)),
    ),
  ),
)
  .annotate({
    description:
      'An array of configuration options that can be set when creating\na bot user for this incoming webhook integration.\n\nThis is an unstable API. Please discuss in chat.zulip.org before\nusing it.\n\n**Changes**: As of Zulip 11.0 (feature level 403), this\nobject is reserved for integration-specific configuration options\nthat can be set when creating a bot user. Previously, this object\nalso included optional webhook URL parameters, which are now\nspecified in the `url_options` object.\n\nBefore Zulip 10.0 (feature level 318), this field was named `config`,\nand was reserved for configuration data key-value pairs.\n',
  })
  .annotate({ identifier: 'WebhookConfigOption' })

export type WebhookConfigOption = Schema.Schema.Type<typeof WebhookConfigOptionSchema>

export const WebhookUrlOptionSchema = Schema.Array(
  Schema.StructWithRest(
    Schema.Struct({
      key: Schema.optionalKey(
        Schema.String.annotate({ description: 'The name of the URL parameter.\n' }),
      ),
      label: Schema.optionalKey(
        Schema.String.annotate({ description: 'The label used for the input field in the UI.\n' }),
      ),
      input_type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The type of input field this URL parameter maps to in the UI.\n',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['key', 'label', 'input_type'].includes(key)),
    ),
  ),
)
  .annotate({
    description:
      'An array of optional URL parameter options for the incoming webhook\nintegration. In the web app, these are used when\n[generating a URL for an integration](/help/generate-integration-url).\n\n**Changes**: Before Zulip 12.0 (feature level 485), `input_type`\nwas named `validator`.\n\nNew in Zulip 11.0 (feature level 403). Previously, these optional\nURL parameter options were included in the `config_options` object.\n',
  })
  .annotate({ identifier: 'WebhookUrlOption' })

export type WebhookUrlOption = Schema.Schema.Type<typeof WebhookUrlOptionSchema>

export const CustomProfileFieldSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The ID of the custom profile field. This will be referenced in the custom\nprofile fields section of user objects.\n',
    }),
    type: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'An integer indicating the type of the custom profile field, which determines\nhow it is configured and displayed to users.\n\nSee the [Custom profile fields](/help/custom-profile-fields#profile-field-types)\narticle for details on what each type means.\n\n- **1**: Short text\n- **2**: Paragraph\n- **3**: Dropdown\n- **4**: Date\n- **5**: Link\n- **6**: Users\n- **7**: External account\n- **8**: Pronouns\n\n**Changes**: Field type `8` added in Zulip 6.0 (feature level 151).\n',
    }),
    order: Schema.Number.check(Schema.isInt()).annotate({
      description:
        "Custom profile fields are displayed in both settings UI and\nUI showing users' profiles in increasing `order`.\n",
    }),
    name: Schema.String.annotate({ description: 'The name of the custom profile field.\n' }),
    hint: Schema.String.annotate({
      description:
        'The help text to be displayed for the custom profile field in user-facing\nsettings UI for configuring custom profile fields.\n',
    }),
    field_data: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Field types 3 (Dropdown) and 7 (External account) support storing\nadditional configuration for the field type in the `field_data` attribute.\n\nFor field type 3 (Dropdown), this attribute is a JSON object\ndefining the choices and the order they will be displayed in the\ndropdown UI for individual users to select an option.\n\nThe interface for field type 7 is not yet stabilized.\n',
      }),
    ),
    display_in_profile_summary: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Whether the custom profile field, display or not on the user card.\n\nMust be false for `Users`\n[profile field types](/help/custom-profile-fields#profile-field-types).\n\nThis field is only included when its value is `true`.\n\n**Changes**: Before Zulip 12.0 (feature level 476), the\n"Paragraph" field type was not supported.\n\nNew in Zulip 6.0 (feature level 146).\n',
    }),
    required: Schema.Boolean.annotate({
      description:
        'Whether an organization administrator has configured this profile field as\nrequired.\n\nBecause the required property is mutable, clients cannot assume that a required\ncustom profile field has a value. The Zulip web application displays a prominent\nbanner to any user who has not set a value for a required field.\n\n**Changes**: New in Zulip 9.0 (feature level 244).\n',
    }),
    editable_by_user: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(true)),
    ).annotate({
      description:
        'Whether regular users can edit this profile field on their own account.\n\nNote that organization administrators can edit custom profile fields for any user\nregardless of this setting.\n\n**Changes**: New in Zulip 10.0 (feature level 296).\n',
    }),
    use_for_user_matching: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Whether this custom profile field should be used to match users in typeahead\nsuggestions. Only allowed for Short Text and External Account\n[profile field types](/help/custom-profile-fields#profile-field-types).\n\nThis field is only included when its value is `true`.\n\n**Changes**: New in Zulip 12.0 (feature level 455).\n',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'type',
          'order',
          'name',
          'hint',
          'field_data',
          'display_in_profile_summary',
          'required',
          'editable_by_user',
          'use_for_user_matching',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Dictionary containing the details of a custom profile field configured\nfor this organization.\n',
  })
  .annotate({ identifier: 'CustomProfileField' })

export type CustomProfileField = Schema.Schema.Type<typeof CustomProfileFieldSchema>

export const CustomProfileFieldHintSchemaSchema = Schema.String.annotate({
  description:
    'The help text to be displayed for the custom profile field in user-facing\nsettings UI for configuring custom profile fields.\n',
  jsonSchemaExamples: ['Your favorite programming language.'],
}).annotate({ identifier: 'CustomProfileFieldHintSchema' })

export type CustomProfileFieldHintSchema = Schema.Schema.Type<
  typeof CustomProfileFieldHintSchemaSchema
>

export const CustomProfileFieldDataSchemaSchema = Schema.Struct({})
  .annotate({
    description:
      'Field types 3 (Dropdown) and 7 (External account) support storing\nadditional configuration for the field type in the `field_data` attribute.\n\nFor field type 3 (Dropdown), this attribute is a JSON object\ndefining the choices and the order they will be displayed in the\ndropdown UI for individual users to select an option.\n\nThe interface for field type 7 is not yet stabilized.\n\nSee [profile field types](/help/custom-profile-fields#profile-field-types)\nor the [`field_type` parameter](/api/create-custom-profile-field#parameter-field_type)\nfor what each field type number means.\n',
    jsonSchemaExamples: [
      { python: { text: 'Python', order: '1' }, java: { text: 'Java', order: '2' } },
    ],
  })
  .annotate({ identifier: 'CustomProfileFieldDataSchema' })

export type CustomProfileFieldDataSchema = Schema.Schema.Type<
  typeof CustomProfileFieldDataSchemaSchema
>

export const CustomProfileFieldDisplayInProfileSummarySchemaSchema = Schema.Boolean.annotate({
  description:
    'Whether clients should display this profile field in the summary section of a\nuser\'s profile (or in a more easily accessible "small profile").\n\nAt most 2 profile fields may have this property be true in a given\norganization.\n\nThe "Users" profile field is not supported, but that is likely to\nbe temporary.\n\n**Changes**: Before Zulip 12.0 (feature level 476), the\n"Paragraph" field type was not supported.\n\nNew in Zulip 6.0 (feature level 146).\n',
  jsonSchemaExamples: [true],
}).annotate({ identifier: 'CustomProfileFieldDisplayInProfileSummarySchema' })

export type CustomProfileFieldDisplayInProfileSummarySchema = Schema.Schema.Type<
  typeof CustomProfileFieldDisplayInProfileSummarySchemaSchema
>

export const CustomProfileFieldRequiredSchemaSchema = Schema.Boolean.annotate({
  description:
    'Whether an organization administrator has configured this profile field as\nrequired.\n\nBecause the required property is mutable, clients cannot assume that a required\ncustom profile field has a value. The Zulip web application displays a prominent\nbanner to any user who has not set a value for a required field.\n\n**Changes**: New in Zulip 9.0 (feature level 244).\n',
  jsonSchemaExamples: [true],
}).annotate({ identifier: 'CustomProfileFieldRequiredSchema' })

export type CustomProfileFieldRequiredSchema = Schema.Schema.Type<
  typeof CustomProfileFieldRequiredSchemaSchema
>

export const CustomProfileFieldEditableByUserSchemaSchema = Schema.Boolean.annotate({
  description:
    'Whether regular users can edit this profile field on their own account.\n\nNote that organization administrators can edit custom profile fields for any user\nregardless of this setting.\n\n**Changes**: New in Zulip 10.0 (feature level 296).\n',
  jsonSchemaExamples: [true],
}).annotate({ identifier: 'CustomProfileFieldEditableByUserSchema' })

export type CustomProfileFieldEditableByUserSchema = Schema.Schema.Type<
  typeof CustomProfileFieldEditableByUserSchemaSchema
>

export const CustomProfileFieldUseForUserMatchingSchemaSchema = Schema.Boolean.annotate({
  description:
    'Whether this custom profile field should be used to match users in typeahead\nsuggestions. Only allowed for Short Text and External Account\n[profile field types](/help/custom-profile-fields#profile-field-types).\n\nThis field is only included when its value is `true`.\n\n**Changes**: New in Zulip 12.0 (feature level 455).\n',
  jsonSchemaExamples: [false],
}).annotate({ identifier: 'CustomProfileFieldUseForUserMatchingSchema' })

export type CustomProfileFieldUseForUserMatchingSchema = Schema.Schema.Type<
  typeof CustomProfileFieldUseForUserMatchingSchemaSchema
>

export const OnboardingStepSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The type of the onboarding step. Valid value is `"one_time_notice"`.\n\n**Changes**: Removed type `"hotspot"` in Zulip 9.0 (feature level 259).\n\nNew in Zulip 8.0 (feature level 233).\n',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the onboarding step.\n' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['type', 'name'].includes(key))),
  )
  .annotate({ description: 'Dictionary containing details of a single onboarding step.\n' })
  .annotate({ identifier: 'OnboardingStep' })

export type OnboardingStep = Schema.Schema.Type<typeof OnboardingStepSchema>

export const RealmAuthenticationMethodSchema = Schema.StructWithRest(
  Schema.Struct({
    enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Boolean describing whether the authentication method (i.e. its key)\nis enabled in this organization.\n',
      }),
    ),
    available: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Boolean describing whether the authentication method is available for use.\nIf false, the organization is not eligible to enable the authentication\nmethod.\n',
      }),
    ),
    unavailable_reason: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Reason why the authentication method is unavailable. This field is optional\nand is only present when 'available' is false.\n",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['enabled', 'available', 'unavailable_reason'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Dictionary describing the properties of an authentication method for the\norganization - its enabled status and availability for use by the\norganization.\n',
  })
  .annotate({ identifier: 'RealmAuthenticationMethod' })

export type RealmAuthenticationMethod = Schema.Schema.Type<typeof RealmAuthenticationMethodSchema>

export const RealmEmojiSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({ description: "The ID for this emoji, same as the object's key.\n" }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The user-friendly name for this emoji. Users in the organization\ncan use this emoji by writing this name between colons (`:name :`).\n',
      }),
    ),
    source_url: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The path relative to the organization's URL where the\nemoji's image can be found.\n",
      }),
    ),
    still_url: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          "Only non-null when the emoji's image is animated.\n\nThe path relative to the organization's URL where a still\n(not animated) version of the emoji can be found. (This is\ncurrently always the first frame of the animation).\n\nThis is useful for clients to display the emoji in contexts\nwhere continuously animating it would be a bad user experience\n(E.g. because it would be distracting).\n\n**Changes**: New in Zulip 5.0 (added as optional field in\nfeature level 97 and then made mandatory, but nullable, in\nfeature level 113).\n",
      }),
    ),
    deactivated: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the emoji has been deactivated or not.\n' }),
    ),
    author_id: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'The user ID of the user who uploaded the custom emoji.\nWill be `null` if the uploader is unknown.\n\n**Changes**: New in Zulip 3.0 (feature level 7). Previously\nwas accessible via an `author` object with an `id` field.\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'name', 'source_url', 'still_url', 'deactivated', 'author_id'].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'Object containing details about an emoji. It has the\nfollowing properties:\n',
  })
  .annotate({ identifier: 'RealmEmoji' })

export type RealmEmoji = Schema.Schema.Type<typeof RealmEmojiSchema>

export const RealmDomainSchema = Schema.StructWithRest(
  Schema.Struct({
    domain: Schema.String.annotate({ description: 'The allowed domain.\n' }),
    allow_subdomains: Schema.Boolean.annotate({
      description: 'Whether subdomains are allowed for this domain.\n',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['domain', 'allow_subdomains'].includes(key)),
    ),
  )
  .annotate({ identifier: 'RealmDomain' })

export type RealmDomain = Schema.Schema.Type<typeof RealmDomainSchema>

export const RealmPlaygroundSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The unique ID for the realm playground.\n',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The user-visible display name of the playground. Clients\nshould display this in UI for picking which playground to\nopen a code block in, to differentiate between multiple\nconfigured playground options for a given pygments\nlanguage.\n\n**Changes**: New in Zulip 4.0 (feature level 49).\n',
      }),
    ),
    pygments_language: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the Pygments language lexer for that\nprogramming language.\n',
      }),
    ),
    url_template: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The [RFC 6570](https://www.rfc-editor.org/rfc/rfc6570.html)\ncompliant URL template for the playground. The template contains\nexactly one variable named `code`, which determines how the\nextracted code should be substituted in the playground URL.\n\n**Changes**: New in Zulip 8.0 (feature level 196). This replaced the\n`url_prefix` parameter, which was used to construct URLs by just\nconcatenating url_prefix and code.\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'name', 'pygments_language', 'url_template'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Object containing details about a realm playground.\n' })
  .annotate({ identifier: 'RealmPlayground' })

export type RealmPlayground = Schema.Schema.Type<typeof RealmPlaygroundSchema>

export const RealmExportSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'The ID of the data export.\n' }),
    ),
    acting_user_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The ID of the user who created the data export.\n',
      }),
    ),
    export_time: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'The UNIX timestamp of when the data export was started.\n',
      }),
    ),
    deleted_timestamp: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description:
          'The UNIX timestamp of when the data export was deleted.\n\nWill be `null` if the data export has not been deleted.\n',
      }),
    ),
    failed_timestamp: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description:
          "The UNIX timestamp of when the data export failed.\n\nWill be `null` if the data export succeeded, or if it's\nstill being generated.\n",
      }),
    ),
    export_url: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          "The URL to download the generated data export.\n\nWill be `null` if the data export failed, if it's\nstill being generated, or if this export happened\non a previous server.\n\n**Changes**: Starting in Zulip 12.1 (feature levels 499-501, and\n506+), this is also `null` for exports that happened on a previous\nserver.\n",
      }),
    ),
    pending: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether the data export is pending, which indicates it\nis still being generated, or if it succeeded, failed or\nwas deleted before being generated.\n\nDepending on the size of the organization, it can take\nanywhere from seconds to an hour to generate the data\nexport.\n',
      }),
    ),
    export_from_prior_server: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether this data export happened on a previous server,\nand thus its tarball is no longer stored on this server.\nThis is `true` for records that were carried across a\nrealm import; the record is preserved for audit purposes\nbut its data is no longer available for download.\n\n**Changes**: New in Zulip 12.1 (feature levels 499-501, and 506+).\n',
      }),
    ),
    export_type: Schema.optionalKey(
      Schema.Literals(['public', 'full_with_consent', 'full_without_consent']).annotate({
        description:
          'Whether the data export is public, full with consent, or full without consent.\n\n- `public` = Public data export.\n- `full_with_consent` = Public and private data export (with consent), which includes private data\n  for users who have granted consent.\n- `full_without_consent` = All public and private data, which includes private data for all users.\n\n**Changes**: Zulip 12.0 (feature level 449) changed the type of\nthis field from int to string with `1` being replaced by `public` and\n`2` being replaced by `full_with_consent`. The option `full_without_consent`\nwas added for full exports without member consent.\n\nNew in Zulip 10.0 (feature level 304). Previously,\nthe export type was not included in these objects because only\npublic data exports could be created or listed via the API or UI.\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'acting_user_id',
          'export_time',
          'deleted_timestamp',
          'failed_timestamp',
          'export_url',
          'pending',
          'export_from_prior_server',
          'export_type',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Object containing details about a\n[data export](/help/export-your-organization).\n',
  })
  .annotate({ identifier: 'RealmExport' })

export type RealmExport = Schema.Schema.Type<typeof RealmExportSchema>

export const UserGroupSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the user group.\n' }),
    ),
    date_created: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'The UNIX timestamp for when the user group was created, in UTC seconds.\n\nA `null` value means the user group has no recorded date, which is often\nbecause the user group is very old, or because it was created via a data\nimport tool or [management command][management-commands].\n\n**Changes**: New in Zulip 10.0 (feature level 292).\n[management-commands]: https://zulip.readthedocs.io/en/latest/production/management-commands.html\n',
      }),
    ),
    creator_id: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'The ID of the user who created this user group.\n\nA `null` value means the user group has no recorded creator, which is often\nbecause the user group is very old, or because it was created via a data\nimport tool or [management command][management-commands].\n\n**Changes**: New in Zulip 10.0 (feature level 292).\n[management-commands]: https://zulip.readthedocs.io/en/latest/production/management-commands.html\n',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The description of the user group.\n' }),
    ),
    members: Schema.optionalKey(
      Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'Array containing the ID of the users who are\nmembers of this user group.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this\nlist also included deactivated users who were members of\nthe user group before being deactivated.\n',
      }),
    ),
    direct_subgroup_ids: Schema.optionalKey(
      Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'Array containing the ID of the direct_subgroups of\nthis user group.\n\n**Changes**: New in Zulip 6.0 (feature level 131).\nIntroduced in feature level 127 as `subgroups`, but\nclients can ignore older events as this feature level\npredates subgroups being fully implemented.\n',
      }),
    ),
    id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'The ID of the user group.\n' }),
    ),
    is_system_group: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether the user group is a system group which cannot be\ndirectly modified by users.\n\n**Changes**: New in Zulip 5.0 (feature level 93).\n',
      }),
    ),
    can_add_members_group: Schema.optionalKey(
      (() => {
        const M0 = GroupSettingValueSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'A [group-setting value][setting-values] defining the set of users who\nhave permission to add members to this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 305). Previously, this\npermission was controlled by the `can_manage_group` setting.\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n',
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    can_join_group: Schema.optionalKey(
      (() => {
        const M0 = GroupSettingValueSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'A [group-setting value][setting-values] defining the set of users who\nhave permission to join this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 301).\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n',
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    can_leave_group: Schema.optionalKey(
      (() => {
        const M0 = GroupSettingValueSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'A [group-setting value][setting-values] defining the set of users who\nhave permission to leave this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 308).\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n',
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    can_manage_group: Schema.optionalKey(
      (() => {
        const M0 = GroupSettingValueSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'A [group-setting value][setting-values] defining the set of users who\nhave permission to [manage this user group][manage-user-groups].\n\n**Changes**: New in Zulip 10.0 (feature level 283).\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n[manage-user-groups]: /help/manage-user-groups\n',
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    can_mention_group: Schema.optionalKey(
      (() => {
        const M0 = GroupSettingValueSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'A [group-setting value][setting-values] defining the set of users who\nhave permission to [mention this user group][mentions].\n\n**Changes**: Before Zulip 9.0 (feature level 258), this setting was\nalways the integer form of a [group-setting value][setting-values].\n\nBefore Zulip 8.0 (feature level 198), this setting was named\n`can_mention_group_id`.\n\nNew in Zulip 8.0 (feature level 191). Previously, groups could be\nmentioned only if they were not [system groups][system-groups].\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n[mentions]: /help/mention-a-user-or-group\n',
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    can_remove_members_group: Schema.optionalKey(
      (() => {
        const M0 = GroupSettingValueSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'A [group-setting value][setting-values] defining the set of users who\nhave permission to remove members from this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 324). Previously, this\npermission was controlled by the `can_manage_group` setting.\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n',
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    deactivated: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether the user group is deactivated. Deactivated groups\ncannot be used as a subgroup of another group or used for\nany other purpose.\n\n**Changes**: New in Zulip 10.0 (feature level 290).\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'name',
          'date_created',
          'creator_id',
          'description',
          'members',
          'direct_subgroup_ids',
          'id',
          'is_system_group',
          'can_add_members_group',
          'can_join_group',
          'can_leave_group',
          'can_manage_group',
          'can_mention_group',
          'can_remove_members_group',
          'deactivated',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: "Object containing the user group's attributes.\n" })
  .annotate({ identifier: 'UserGroup' })

export type UserGroup = Schema.Schema.Type<typeof UserGroupSchema>

export const GroupSettingValueUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    new: (() => {
      const M0 = Schema.Unknown.annotate({
        description:
          'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
      })
      const M1 = GroupSettingValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
    old: Schema.optionalKey(
      (() => {
        const M0 = Schema.Unknown.annotate({
          description:
            'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
        })
        const M1 = GroupSettingValueSchema
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['new', 'old'].includes(key))),
  )
  .annotate({ identifier: 'GroupSettingValueUpdate' })

export type GroupSettingValueUpdate = Schema.Schema.Type<typeof GroupSettingValueUpdateSchema>

export const InviteSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The ID of the invitation.\n\nNote that email invitations and reusable invitation links are stored\nin different database tables on the server, so each ID is guaranteed\nto be unique in combination with the boolean value of `is_multiuse`,\ne.g. there can only be one invitation with `id: 1` and `is_multiuse:\ntrue`.\n',
      }),
    ),
    invited_by_user_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The [user ID](/api/get-user) of the user who created the invitation.\n\n**Changes**: New in Zulip 3.0 (feature level 22), replacing the `ref`\nfield which contained the Zulip display email address of the user who\ncreated the invitation.\n',
      }),
    ),
    invited: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The UNIX timestamp for when the invitation was created, in UTC seconds.\n',
      }),
    ),
    expiry_date: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'The UNIX timestamp for when the invitation will expire, in UTC seconds.\nIf `null`, the invitation never expires.\n',
      }),
    ),
    invited_as: Schema.optionalKey(
      Schema.Literals([100, 200, 300, 400, 600]).annotate({
        description:
          'The [organization-level role](/api/roles-and-permissions) of the user that\nis created when the invitation is accepted.\nPossible values are:\n\n- 100 = Organization owner\n- 200 = Organization administrator\n- 300 = Organization moderator\n- 400 = Member\n- 600 = Guest\n',
      }),
    ),
    email: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The email address the invitation was sent to. This will not be present when\n`is_multiuse` is `true` (i.e. the invitation is a reusable invitation link).\n',
      }),
    ),
    notify_referrer_on_join: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'A boolean indicating whether the referrer has opted to receive a direct\nmessage from [notification bot](/help/configure-automated-notices) when a user\naccount is created using this invitation.\n\n**Changes**: New in Zulip 9.0 (feature level 267). Previously,\nreferrers always received such direct messages.\n',
      }),
    ),
    link_url: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The URL of the reusable invitation link. This will not be present when\n`is_multiuse` is `false` (i.e. the invitation is an email invitation).\n',
      }),
    ),
    is_multiuse: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'A boolean specifying whether the [invitation](/help/invite-new-users) is a\nreusable invitation link or an email invitation.\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'invited_by_user_id',
          'invited',
          'expiry_date',
          'invited_as',
          'email',
          'notify_referrer_on_join',
          'link_url',
          'is_multiuse',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'A dictionary containing details about an [invitation](/help/invite-new-users).\n',
  })
  .annotate({ identifier: 'Invite' })

export type Invite = Schema.Schema.Type<typeof InviteSchema>

export const InviteExpirationParameterSchema = Schema.NullOr(Schema.Number.check(Schema.isInt()))
  .annotate({
    description:
      'The number of minutes before the invitation will expire. If `null`, the\ninvitation will never expire. If unspecified, the server will use a default\nvalue (based on the `INVITATION_LINK_VALIDITY_MINUTES` server setting, which\ndefaults to 14400, i.e. 10 days) for when the invitation will expire.\n\n**Changes**: New in Zulip 6.0 (feature level 126). Previously, there was an\n`invite_expires_in_days` parameter, which specified the duration in days instead\nof minutes.\n',
    jsonSchemaExamples: [14400],
  })
  .annotate({ identifier: 'InviteExpirationParameter' })

export type InviteExpirationParameter = Schema.Schema.Type<typeof InviteExpirationParameterSchema>

export const InviteRoleParameterSchema = Schema.Literals([100, 200, 300, 400, 600])
  .pipe(Schema.withDecodingDefault(Effect.succeed(400)))
  .annotate({
    description:
      'The [organization-level role](/api/roles-and-permissions) of the user that is\ncreated when the invitation is accepted.\nPossible values are:\n\n- 100 = Organization owner\n- 200 = Organization administrator\n- 300 = Organization moderator\n- 400 = Member\n- 600 = Guest\n\nUsers can only create invitation links for\n[roles with equal or stricter restrictions](/api/roles-and-permissions#permission-levels)\nas their own. For example, a moderator cannot invite someone to be an owner\nor administrator, but they can invite them to be a moderator or member.\n\n**Changes**: In Zulip 4.0 (feature level 61), added support for inviting\nusers as moderators.\n',
    jsonSchemaExamples: [600],
  })
  .annotate({ identifier: 'InviteRoleParameter' })

export type InviteRoleParameter = Schema.Schema.Type<typeof InviteRoleParameterSchema>

export const SubscriptionSchema = Schema.StructWithRest(
  Schema.Struct({
    stream_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The unique ID of a channel.\n',
      }),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of a channel.\n' })),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The [description](/help/change-the-channel-description) of the channel in [Zulip-flavored Markdown](/help/format-your-message-using-markdown) format,\nintended to be used to prepopulate UI for editing a channel's\ndescription.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n\nSee also `rendered_description`.\n",
      }),
    ),
    rendered_description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The [description](/help/change-the-channel-description) of the channel rendered as HTML, intended to\nbe used when displaying the channel description in a UI.\n\nOne should use the standard Zulip rendered_markdown CSS when\ndisplaying this content so that emoji, LaTeX, and other syntax\nwork correctly. And any client-side security logic for\nuser-generated message content should be applied when displaying\nthis HTML as though it were the body of a Zulip message.\n\nSee also `description`.\n',
      }),
    ),
    date_created: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The UNIX timestamp for when the channel was created, in UTC seconds.\n\n**Changes**: New in Zulip 4.0 (feature level 30).\n',
      }),
    ),
    creator_id: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'The ID of the user who created this channel.\n\nA `null` value means the channel has no recorded creator, which is often\nbecause the channel is very old, was created during realm creation or\nbecause it was created via a data import tool or [management command][management-commands].\n\n**Changes**: New in Zulip 9.0 (feature level 254).\n\n[management-commands]: https://zulip.readthedocs.io/en/latest/production/management-commands.html\n',
      }),
    ),
    invite_only: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Specifies whether the channel is private or not.\nOnly people who have been invited can access a private channel.\n',
      }),
    ),
    subscribers: Schema.optionalKey(
      Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'A list of user IDs of users who are also subscribed\nto a given channel. Included only if `include_subscribers` is `true`.\n',
      }),
    ),
    partial_subscribers: Schema.optionalKey(
      Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'If [`include_subscribers="partial"`](/api/get-subscriptions#parameter-include_subscribers)\nwas requested, the server may, at its discretion, send a\n`partial_subscribers` list rather than a `subscribers` list\nfor channels with a large number of subscribers.\n\nThe `partial_subscribers` list contains an arbitrary\nsubset of the channel\'s subscribers that is guaranteed\nto include all bot user subscribers as well as all\nusers who have been active in the last 14 days, but\notherwise can be chosen arbitrarily by the server.\n\n**Changes**: New in Zulip 11.0 (feature level 412).\n',
      }),
    ),
    desktop_notifications: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          'A boolean specifying whether desktop notifications\nare enabled for the given channel.\n\nA `null` value means the value of this setting\nshould be inherited from the user-level default\nsetting, `enable_stream_desktop_notifications`, for\nthis channel.\n',
      }),
    ),
    email_notifications: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          'A boolean specifying whether email notifications\nare enabled for the given channel.\n\nA `null` value means the value of this setting\nshould be inherited from the user-level default\nsetting, `enable_stream_email_notifications`, for\nthis channel.\n',
      }),
    ),
    wildcard_mentions_notify: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          'A boolean specifying whether wildcard mentions\ntrigger notifications as though they were personal\nmentions in this channel.\n\nA `null` value means the value of this setting\nshould be inherited from the user-level default\nsetting, wildcard_mentions_notify, for\nthis channel.\n',
      }),
    ),
    push_notifications: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          'A boolean specifying whether push notifications\nare enabled for the given channel.\n\nA `null` value means the value of this setting\nshould be inherited from the user-level default\nsetting, `enable_stream_push_notifications`, for\nthis channel.\n',
      }),
    ),
    audible_notifications: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          'A boolean specifying whether audible notifications\nare enabled for the given channel.\n\nA `null` value means the value of this setting\nshould be inherited from the user-level default\nsetting, `enable_stream_audible_notifications`, for\nthis channel.\n',
      }),
    ),
    pin_to_top: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'A boolean specifying whether the given channel has been pinned\nto the top.\n',
      }),
    ),
    is_muted: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether the user has muted the channel. Muted channels do\nnot count towards your total unread count and do not show\nup in the `Combined feed` view (previously known as `All messages`).\n\n**Changes**: Prior to Zulip 2.1.0, this feature was\nrepresented by the more confusingly named `in_home_view` (with the\nopposite value, `in_home_view=!is_muted`).\n',
      }),
    ),
    web_left_sidebar_topics_order: Schema.optionalKey(
      Schema.Literals([0, 1, 2]).annotate({
        description:
          "Whether the web/desktop application's left sidebar lists the\nchannel's resolved topics after its unresolved ones.\n\n- 0 - The value of this setting should be inherited from the\n  user-level default setting, `web_left_sidebar_topics_order`,\n  for this channel.\n- 1 - All topics in order of recent activity\n- 2 - Resolved topics after unresolved topics\n\n**Changes**: New in Zulip 14.0 (feature level 525).\n",
      }),
    ),
    in_home_view: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Legacy property for if the given channel is muted, with inverted meaning.\n\n**Changes**: Deprecated in Zulip 2.1.0. Clients should use `is_muted`\nwhere available.\n',
        jsonSchemaDeprecated: true,
      }),
    ),
    is_announcement_only: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether only organization administrators can post to the channel.\n\n**Changes**: Deprecated in Zulip 3.0 (feature level 1). Clients\nshould use `stream_post_policy` instead.\n',
        jsonSchemaDeprecated: true,
      }),
    ),
    is_web_public: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether the channel has been configured to allow unauthenticated\naccess to its message history from the web.\n',
      }),
    ),
    color: Schema.optionalKey(
      Schema.String.annotate({ description: "The user's personal color for the channel.\n" }),
    ),
    stream_post_policy: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'A deprecated representation of a superset of the users who\nhave permission to post messages to the channel available\nfor backwards-compatibility. Clients should use\n`can_send_message_group` instead.\n\nIt is an enum with the following possible values, corresponding\nto roles/system groups:\n\n- 1 = Any user can post.\n- 2 = Only administrators can post.\n- 3 = Only [full members][calc-full-member] can post.\n- 4 = Only moderators can post.\n\n**Changes**: Deprecated in Zulip 10.0 (feature level 333) and\nreplaced by `can_send_message_group`, which supports finer\nresolution of configurations, resulting in this property being\ninaccurate following that transition.\n\nNew in Zulip 3.0 (feature level 1), replacing the previous\n`is_announcement_only` boolean.\n\n[calc-full-member]: /api/roles-and-permissions#determining-if-a-user-is-a-full-member\n',
        jsonSchemaDeprecated: true,
      }),
    ),
    message_retention_days: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'Number of days that messages sent to this channel will be stored\nbefore being automatically deleted by the [message retention\npolicy](/help/message-retention-policy). There are two special values:\n\n- `null`, the default, means the channel will inherit the organization\n  level setting.\n- `-1` encodes retaining messages in this channel forever.\n\n**Changes**: New in Zulip 3.0 (feature level 17).\n',
      }),
    ),
    default_push_notifications: Schema.optionalKey(DefaultPushNotificationsSchema),
    history_public_to_subscribers: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether the history of the channel is public to its subscribers.\n\nCurrently always true for public channels (i.e. `"invite_only": false` implies\n`"history_public_to_subscribers": true`), but clients should not make that\nassumption, as we may change that behavior in the future.\n',
      }),
    ),
    first_message_id: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'The ID of the first message in the channel.\n\nIntended to help clients determine whether they need to display\nUI like the "show all topics" widget that would suggest the channel\nhas older history that can be accessed.\n\nIs `null` for channels with no message history.\n',
      }),
    ),
    folder_id: Schema.optionalKey(FolderIdSchema),
    topics_policy: Schema.optionalKey(TopicsPolicySchema),
    is_recently_active: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether the channel has recent message activity. Clients should use this to implement\n[hiding inactive channels](/help/manage-inactive-channels).\n\n**Changes**: New in Zulip 10.0 (feature level 323). Previously, clients implemented the\ndemote_inactive_streams from local message history, resulting in a choppy loading\nexperience.\n',
      }),
    ),
    stream_weekly_traffic: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'The average number of messages sent to the channel per week, as\nestimated based on recent weeks, rounded to the nearest integer.\n\nIf `null`, the channel was recently created and there is\ninsufficient data to estimate the average traffic.\n',
      }),
    ),
    can_add_subscribers_group: Schema.optionalKey(ChannelCanAddSubscribersGroupSchema),
    can_remove_subscribers_group: Schema.optionalKey(CanRemoveSubscribersGroupSchema),
    can_administer_channel_group: Schema.optionalKey(CanAdministerChannelGroupSchema),
    can_delete_any_message_group: Schema.optionalKey(CanDeleteAnyMessageGroupSchema),
    can_delete_own_message_group: Schema.optionalKey(CanDeleteOwnMessageGroupSchema),
    can_move_messages_out_of_channel_group: Schema.optionalKey(
      CanMoveMessagesOutOfChannelGroupSchema,
    ),
    can_move_messages_within_channel_group: Schema.optionalKey(
      CanMoveMessagesWithinChannelGroupSchema,
    ),
    can_send_message_group: Schema.optionalKey(CanSendMessageGroupSchema),
    can_subscribe_group: Schema.optionalKey(CanSubscribeGroupSchema),
    can_resolve_topics_group: Schema.optionalKey(CanResolveTopicsGroupSchema),
    can_create_topic_group: Schema.optionalKey(CanCreateTopicGroupSchema),
    is_archived: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'A boolean indicating whether the channel is [archived](/help/archive-a-channel).\n\n**Changes**: New in Zulip 10.0 (feature level 315).\nPreviously, subscriptions only included active\nchannels. Note that some endpoints will never return archived\nchannels unless the client declares explicit support for\nthem via the `archived_channels` client capability.\n',
      }),
    ),
    subscriber_count: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The total number of non-deactivated users (including bots) who\nare subscribed to the channel. Clients are responsible for updating\nthis value using `peer_add` and `peer_remove` events.\n\nThe server's internals cannot guarantee this value is correctly\nsynced with `peer_add` and `peer_remove` events for the channel. As\na result, if a (rare) race occurs between a change in the channel's\nsubscribers and fetching this value, it is possible for a client\nthat is correctly following the events protocol to end up with a\npermanently off-by-one error in the channel's subscriber count.\n\nClients are recommended to fetch full subscriber data for a channel\nin contexts where it is important to avoid this risk. The official\nweb application, for example, uses this field primarily while\nwaiting to fetch a given channel's full subscriber list from the\nserver.\n\n**Changes**: New in Zulip 11.0 (feature level 394).\n",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'stream_id',
          'name',
          'description',
          'rendered_description',
          'date_created',
          'creator_id',
          'invite_only',
          'subscribers',
          'partial_subscribers',
          'desktop_notifications',
          'email_notifications',
          'wildcard_mentions_notify',
          'push_notifications',
          'audible_notifications',
          'pin_to_top',
          'is_muted',
          'web_left_sidebar_topics_order',
          'in_home_view',
          'is_announcement_only',
          'is_web_public',
          'color',
          'stream_post_policy',
          'message_retention_days',
          'default_push_notifications',
          'history_public_to_subscribers',
          'first_message_id',
          'folder_id',
          'topics_policy',
          'is_recently_active',
          'stream_weekly_traffic',
          'can_add_subscribers_group',
          'can_remove_subscribers_group',
          'can_administer_channel_group',
          'can_delete_any_message_group',
          'can_delete_own_message_group',
          'can_move_messages_out_of_channel_group',
          'can_move_messages_within_channel_group',
          'can_send_message_group',
          'can_subscribe_group',
          'can_resolve_topics_group',
          'can_create_topic_group',
          'is_archived',
          'subscriber_count',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Subscription' })

export type Subscription = Schema.Schema.Type<typeof SubscriptionSchema>

export const DefaultChannelGroupSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Name of the default channel group.\n' }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'Description of the default channel group.\n' }),
    ),
    id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The ID of the default channel group.\n',
      }),
    ),
    streams: Schema.optionalKey(
      Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'An array of IDs of all the channels in the default stream group.\n\n**Changes**: Before Zulip 10.0 (feature level 330), we sent array\nof dictionaries where each dictionary contained details about a\nsingle stream in the default stream group.\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['name', 'description', 'id', 'streams'].includes(key)),
    ),
  )
  .annotate({ description: 'Dictionary containing details of a default channel\ngroup.\n' })
  .annotate({ identifier: 'DefaultChannelGroup' })

export type DefaultChannelGroup = Schema.Schema.Type<typeof DefaultChannelGroupSchema>

export const EmailAddressVisibilitySchema = Schema.Number.check(Schema.isInt())
  .annotate({
    description:
      "The [policy][permission-level] for [which other users][help-email-visibility]\nin this organization can see the user's real email address.\n\n- 1 = Everyone\n- 2 = Members only\n- 3 = Administrators only\n- 4 = Nobody\n- 5 = Moderators only\n\n**Changes**: New in Zulip 7.0 (feature level 163), replacing the\nrealm-level setting.\n\n[permission-level]: /api/roles-and-permissions#permission-levels\n[help-email-visibility]: /help/configure-email-visibility\n",
  })
  .annotate({ identifier: 'EmailAddressVisibility' })

export type EmailAddressVisibility = Schema.Schema.Type<typeof EmailAddressVisibilitySchema>

export const EmojiBaseSchema = Schema.Struct({
  emoji_name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the emoji.\n' })),
  emoji_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique identifier, defining the specific emoji codepoint requested,\nwithin the namespace of the `reaction_type`.\n',
    }),
  ),
  reaction_type: Schema.optionalKey(
    Schema.Literals(['unicode_emoji', 'realm_emoji', 'zulip_extra_emoji']).annotate({
      description:
        'A string indicating the type of emoji. Each emoji `reaction_type`\nhas an independent namespace for values of `emoji_code`.\n\nMust be one of the following values:\n\n- `unicode_emoji` : In this namespace, `emoji_code` will be a\n  dash-separated hex encoding of the sequence of Unicode codepoints\n  that define this emoji in the Unicode specification.\n\n- `realm_emoji` : In this namespace, `emoji_code` will be the ID of\n  the uploaded [custom emoji](/help/custom-emoji).\n\n- `zulip_extra_emoji` : These are special emoji included with Zulip.\n  In this namespace, `emoji_code` will be the name of the emoji (e.g.\n  "zulip").\n',
    }),
  ),
}).annotate({ identifier: 'EmojiBase' })

export type EmojiBase = Schema.Schema.Type<typeof EmojiBaseSchema>

export const EmojiReactionSchema = (() => {
  const M0 = EmojiBaseSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      emoji_code: Schema.optionalKey(Schema.Unknown),
      emoji_name: Schema.optionalKey(Schema.Unknown),
      reaction_type: Schema.optionalKey(Schema.Unknown),
      user_id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The ID of the user who added the reaction.\n\n**Changes**: New in Zulip 3.0 (feature level 2), which\ndeprecated the `user` object.\n',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['emoji_code', 'emoji_name', 'reaction_type', 'user_id'].includes(key),
      ),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'EmojiReaction' })

export type EmojiReaction = Schema.Schema.Type<typeof EmojiReactionSchema>

export const EmojiReactionEventSchema = (() => {
  const M0 = EmojiBaseSchema
  const M1 = Schema.Struct({
    user_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The ID of the user who added the reaction.\n\n**Changes**: In Zulip 12.0 (feature level 484),\nthe deprecated `user` object field was removed. It contained\nthe following properties: `user_id`, `email`,\n`full_name`, and `is_mirror_dummy`.\n\nPreviously, in Zulip 10.0 (feature level 339), this\nobject was temporarily re-added to support older mobile\nclients, after having been removed in Zulip 10.0\n(feature level 328).\n\nNew in Zulip 3.0 (feature level 2).\n',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'EmojiReactionEvent' })

export type EmojiReactionEvent = Schema.Schema.Type<typeof EmojiReactionEventSchema>

export const MessagesBaseSchema = Schema.Struct({
  avatar_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The URL of the message sender's avatar. Can be `null` only if\nthe current user has access to the sender's real email address\nand `client_gravatar` was `true`.\n\nIf `null`, then the sender has not uploaded an avatar in Zulip,\nand the client can compute the gravatar URL by hashing the\nsender's email address, which corresponds in this case to their\nreal email address.\n\n**Changes**: Before Zulip 7.0 (feature level 163), access to a\nuser's real email address was a realm-level setting. As of this\nfeature level, `email_address_visibility` is a user setting.\n",
    }),
  ),
  client: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A Zulip "client" string, describing what Zulip client\nsent the message.\n',
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The content/body of the message.\nWhen `apply_markdown` is set, it will be in HTML format.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n",
    }),
  ),
  content_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The HTTP `content_type` for the message content. This\nwill be `text/html` or `text/x-markdown`, depending on\nwhether `apply_markdown` was set.\n\nSee the help center article on [message formatting](/help/format-your-message-using-markdown) for details on Zulip-flavored Markdown.\n',
    }),
  ),
  display_recipient: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({
        description: 'The name of the channel the message was received in.\n',
      }),
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the user.\n' }),
            ),
            email: Schema.optionalKey(
              Schema.String.annotate({ description: 'Zulip API email of the user.\n' }),
            ),
            full_name: Schema.optionalKey(
              Schema.String.annotate({ description: 'Full name of the user.\n' }),
            ),
            is_mirror_dummy: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Whether the user is a mirror dummy.\n' }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['id', 'email', 'full_name', 'is_mirror_dummy'].includes(key),
            ),
          ),
        ),
      ).annotate({
        description:
          'An array of dictionaries containing basic data on the users who\nreceived the message.\n',
      }),
    ]).annotate({
      description: 'Data on the recipient of the message. Will be one of the following:\n',
    }),
  ),
  edit_history: Schema.optionalKey(
    Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          prev_content: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Only present if message's content was edited.\n\nThe content of the message immediately prior to this\nedit event.\n",
            }),
          ),
          prev_rendered_content: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Only present if message's content was edited.\n\nThe rendered HTML representation of `prev_content`.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n",
            }),
          ),
          prev_stream: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "Only present if message's channel was edited.\n\nThe channel ID of the message immediately prior to this\nedit event.\n\n**Changes**: New in Zulip 3.0 (feature level 1).\n",
            }),
          ),
          prev_topic: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Only present if message's topic was edited.\n\nThe topic of the message immediately prior to this\nedit event.\n\n**Changes**: New in Zulip 5.0 (feature level 118).\nPreviously, this field was called `prev_subject`;\nclients are recommended to rename `prev_subject` to\n`prev_topic` if present for compatibility with\nolder Zulip servers.\n",
            }),
          ),
          stream: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "Only present if message's channel was edited.\n\nThe ID of the channel containing the message\nimmediately after this edit event.\n\n**Changes**: New in Zulip 5.0 (feature level 118).\n",
            }),
          ),
          timestamp: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The UNIX timestamp for the edit.\n',
          }),
          topic: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Only present if message's topic was edited.\n\nThe topic of the message immediately after this edit event.\n\n**Changes**: New in Zulip 5.0 (feature level 118).\n",
            }),
          ),
          user_id: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description:
              'The ID of the user that made the edit.\n\nWill be `null` only for edit history\nevents predating March 2017.\n\nClients can display edit history events where this\nis `null` as modified by either the sender (for content\nedits) or an unknown user (for topic edits).\n',
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'prev_content',
              'prev_rendered_content',
              'prev_stream',
              'prev_topic',
              'stream',
              'timestamp',
              'topic',
              'user_id',
            ].includes(key),
          ),
        ),
      ),
    ).annotate({
      description:
        'An array of objects, with each object documenting the\nchanges in a previous edit made to the message,\nordered chronologically from most recent to least recent\nedit.\n\nNot present if the message has never been edited or moved,\nor if [viewing message edit history][edit-history-access]\nis not allowed in the organization.\n\nEvery object will contain `user_id` and `timestamp`.\n\nThe other fields are optional, and will be present or not\ndepending on whether the channel, topic, and/or message\ncontent were modified in the edit event. For example, if\nonly the topic was edited, only `prev_topic` and `topic`\nwill be present in addition to `user_id` and `timestamp`.\n\n[edit-history-access]: /help/restrict-message-edit-history-access\n\n**Changes**: In Zulip 10.0 (feature level 284), removed the\n`prev_rendered_content_version` field as it is an internal\nserver implementation detail not used by any client.\n',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The unique message ID. Messages should always be\ndisplayed sorted by ID.\n',
    }),
  ),
  is_me_message: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the message is a [/me status message][status-messages]\n\n[status-messages]: /help/format-your-message-using-markdown#status-messages\n',
    }),
  ),
  last_edit_timestamp: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The UNIX timestamp for when the message's content was last edited, in\nUTC seconds.\n\nNot present if the message's content has never been edited.\n\nClients should use this field, rather than parsing the `edit_history`\narray, to display an indicator that the message has been edited.\n\n**Changes**: Prior to Zulip 10.0 (feature level 365), this was the\ntime when the message was last edited or moved.\n",
    }),
  ),
  last_moved_timestamp: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The UNIX timestamp for when the message was last moved to a different\nchannel or topic, in UTC seconds.\n\nNot present if the message has never been moved, or if the only topic\nmoves for the message are [resolving or unresolving](/help/resolve-a-topic)\nthe message's topic.\n\nClients should use this field, rather than parsing the `edit_history`\narray, to display an indicator that the message has been moved.\n\n**Changes**: New in Zulip 10.0 (feature level 365). Previously,\nparsing the `edit_history` array was required in order to correctly\ndisplay moved message indicators.\n",
    }),
  ),
  reactions: Schema.optionalKey(
    Schema.Array(EmojiReactionSchema).annotate({
      description:
        'Data on any [reactions](/help/emoji-reactions) to the message,\nordered chronologically from oldest to newest reaction.\n\n**Changes**: In Zulip 10.0 (feature level 328), the deprecated `user`\nobject was removed from the data for each reaction. It contained the\nfollowing information about the user who added the reaction: `id`,\n`email`, `full_name` and `is_mirror_dummy`.\n',
    }),
  ),
  recipient_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'A unique ID for the set of users receiving the\nmessage (either a channel or group of users). Useful primarily\nfor hashing.\n\n**Changes**: In Zulip 12.0 (feature level 482),\n`recipient_id` in 1:1 direct messages changed to a new\nvalue; it still has the semantics of "the 1:1 conversation\nwith a specific user," but the raw value changed due to\ninternal changes.\n\nBefore Zulip 10.0 (feature level 327), `recipient_id`\nwas the same across all incoming 1:1 direct messages. Now, each\nincoming message uniquely shares a `recipient_id` with outgoing\nmessages in the same conversation.\n',
    }),
  ),
  sender_email: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Zulip API email address of the message's sender.\n",
    }),
  ),
  sender_full_name: Schema.optionalKey(
    Schema.String.annotate({ description: "The full name of the message's sender.\n" }),
  ),
  sender_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "The user ID of the message's sender.\n",
    }),
  ),
  sender_realm_str: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string identifier for the realm the sender is in. Unique only within\nthe context of a given Zulip server.\n\nE.g. on `example.zulip.com`, this will be `example`.\n',
    }),
  ),
  stream_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Only present for channel messages; the ID of the channel.\n',
    }),
  ),
  subject: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `topic` of the message. Currently always `""` for direct messages,\nthough this could change if Zulip adds support for topics in direct\nmessage conversations.\n\nThe field name is a legacy holdover from when topics were\ncalled "subjects" and will eventually change.\n\nFor clients that don\'t support the `empty_topic_name` [client capability][client-capabilities],\nthe empty string value is replaced with the value of `realm_empty_topic_display_name`\nfound in the [POST /register](/api/register-queue) response, for channel messages.\n\n**Changes**: Before Zulip 10.0 (feature level 334), `empty_topic_name`\nclient capability didn\'t exist and empty string as the topic name for\nchannel messages wasn\'t allowed.\n\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n',
    }),
  ),
  submessages: Schema.optionalKey(
    Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          msg_type: Schema.optionalKey(
            Schema.String.annotate({ description: 'The type of the message.\n' }),
          ),
          content: Schema.optionalKey(
            Schema.String.annotate({ description: 'The new content of the submessage.\n' }),
          ),
          message_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The ID of the message to which the submessage has been added.\n',
            }),
          ),
          sender_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The ID of the user who sent the message.\n',
            }),
          ),
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The ID of the submessage.\n',
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['msg_type', 'content', 'message_id', 'sender_id', 'id'].includes(key),
          ),
        ),
      ),
    ).annotate({ description: 'Data used for certain experimental Zulip integrations.\n' }),
  ),
  timestamp: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The UNIX timestamp for when the message was sent,\nin UTC seconds.\n',
    }),
  ),
  topic_links: Schema.optionalKey(
    Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          text: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The original link text present in the topic.\n',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The expanded target url which the link points to.\n',
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['text', 'url'].includes(key)),
        ),
      ),
    ).annotate({
      description:
        "Data on any links to be included in the `topic`\nline (these are generated by [custom linkification\nfilters](/help/add-a-custom-linkifier) that match content in the\nmessage's topic.)\n\n**Changes**: This field contained a list of urls before\nZulip 4.0 (feature level 46).\n\nNew in Zulip 3.0 (feature level 1). Previously, this field was called\n`subject_links`; clients are recommended to rename `subject_links` to `topic_links`\nif present for compatibility with older Zulip servers.\n",
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the message: `"stream"` or `"private"`.\n',
    }),
  ),
})
  .annotate({ description: 'Object containing details of the message.\n' })
  .annotate({ identifier: 'MessagesBase' })

export type MessagesBase = Schema.Schema.Type<typeof MessagesBaseSchema>

export const MessagesEventSchema = (() => {
  const M0 = MessagesBaseSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      avatar_url: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
      client: Schema.optionalKey(Schema.Unknown),
      content: Schema.optionalKey(Schema.Unknown),
      content_type: Schema.optionalKey(Schema.Unknown),
      display_recipient: Schema.optionalKey(Schema.Unknown),
      edit_history: Schema.optionalKey(Schema.Unknown),
      id: Schema.optionalKey(Schema.Unknown),
      is_me_message: Schema.optionalKey(Schema.Unknown),
      last_edit_timestamp: Schema.optionalKey(Schema.Unknown),
      last_moved_timestamp: Schema.optionalKey(Schema.Unknown),
      reactions: Schema.optionalKey(Schema.Unknown),
      recipient_id: Schema.optionalKey(Schema.Unknown),
      sender_email: Schema.optionalKey(Schema.Unknown),
      sender_full_name: Schema.optionalKey(Schema.Unknown),
      sender_id: Schema.optionalKey(Schema.Unknown),
      sender_realm_str: Schema.optionalKey(Schema.Unknown),
      stream_id: Schema.optionalKey(Schema.Unknown),
      subject: Schema.optionalKey(Schema.Unknown),
      submessages: Schema.optionalKey(Schema.Unknown),
      timestamp: Schema.optionalKey(Schema.Unknown),
      topic_links: Schema.optionalKey(Schema.Unknown),
      type: Schema.optionalKey(Schema.Unknown),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'avatar_url',
          'client',
          'content',
          'content_type',
          'display_recipient',
          'edit_history',
          'id',
          'is_me_message',
          'last_edit_timestamp',
          'last_moved_timestamp',
          'reactions',
          'recipient_id',
          'sender_email',
          'sender_full_name',
          'sender_id',
          'sender_realm_str',
          'stream_id',
          'subject',
          'submessages',
          'timestamp',
          'topic_links',
          'type',
        ].includes(key),
      ),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'MessagesEvent' })

export type MessagesEvent = Schema.Schema.Type<typeof MessagesEventSchema>

export const ModernPresenceFormatSchema = Schema.StructWithRest(
  Schema.Struct({
    active_timestamp: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The UNIX timestamp of the last time a client connected\nto Zulip reported that the user was actually present\n(e.g. via focusing a browser window or interacting\nwith a computer running the desktop app).\n\nClients should display users with a current\n`active_timestamp` as fully present.\n',
      }),
    ),
    idle_timestamp: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          "The UNIX timestamp of the last time the user had a\nclient connected to Zulip, including idle clients\nwhere the user hasn't interacted with the system\nrecently.\n\nThe Zulip server has no way of distinguishing whether\nan idle web app user is at their computer, but hasn't\ninteracted with the Zulip tab recently, or simply left\ntheir desktop computer on when they left.\n\nThus, clients should display users with a current\n`idle_timestamp` but no current `active_timestamp` as\npotentially present.\n",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['active_timestamp', 'idle_timestamp'].includes(key)),
    ),
  )
  .annotate({
    description:
      '`{user_id}`: Presence data (modern format) for the user with\nthe specified ID.\n',
  })
  .annotate({ identifier: 'ModernPresenceFormat' })

export type ModernPresenceFormat = Schema.Schema.Type<typeof ModernPresenceFormatSchema>

export const LegacyPresenceFormatSchema = Schema.StructWithRest(
  Schema.Struct({
    client: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The client\'s platform name.\n\n**Changes**: Starting with Zulip 7.0 (feature level 178), this will\nalways be `"website"` as the server no longer stores which client\nsubmitted presence data.\n',
      }),
    ),
    status: Schema.optionalKey(
      Schema.Literals(['idle', 'active']).annotate({
        description:
          'The status of the user on this client. Will be either `"idle"`\nor `"active"`.\n',
      }),
    ),
    timestamp: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          "The UNIX timestamp of when this client sent the user's presence\nto the server with the precision of a second.\n",
      }),
    ),
    pushable: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether the client is capable of showing mobile/push notifications\nto the user.\n\nNot present in objects with the `"aggregated"` key.\n\n**Changes**: Starting with Zulip 7.0 (feature level 178), always\n`false` when present as the server no longer stores which client\nsubmitted presence data.\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['client', 'status', 'timestamp', 'pushable'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      '`{client_name}` or `"aggregated"`: Object containing the details of the user\'s\npresence.\n\n**Changes**: Starting with Zulip 7.0 (feature level 178), this will always\ncontain two keys, `"website"` and `"aggregated"`, with identical data. The\nserver no longer stores which client submitted presence updates.\n\nPreviously, the `{client_name}` keys for these objects were the names of the\ndifferent clients where the user was logged in, for example `website` or\n`ZulipDesktop`.\n',
  })
  .annotate({ identifier: 'LegacyPresenceFormat' })

export type LegacyPresenceFormat = Schema.Schema.Type<typeof LegacyPresenceFormatSchema>

export const UserStatusSchema = Schema.StructWithRest(
  Schema.Struct({
    away: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If present, the user has marked themself "away".\n\n**Changes**: Deprecated in Zulip 6.0 (feature level 148);\nstarting with that feature level, `away` is a legacy way to\naccess the user\'s `presence_enabled` setting, with\n`away = !presence_enabled`. To be removed in a future release.\n',
        jsonSchemaDeprecated: true,
      }),
    ),
    status_text: Schema.optionalKey(
      Schema.String.annotate({
        description: "If present, the text content of the user's status message.\n",
      }),
    ),
    emoji_name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "If present, the name for the emoji to associate with the user's status.\n\n**Changes**: New in Zulip 5.0 (feature level 86).\n",
      }),
    ),
    emoji_code: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'If present, a unique identifier, defining the specific emoji codepoint\nrequested, within the namespace of the `reaction_type`.\n\n**Changes**: New in Zulip 5.0 (feature level 86).\n',
      }),
    ),
    reaction_type: Schema.optionalKey(
      Schema.Literals(['unicode_emoji', 'realm_emoji', 'zulip_extra_emoji']).annotate({
        description:
          'If present, a string indicating the type of emoji. Each emoji\n`reaction_type` has an independent namespace for values of `emoji_code`.\n\nMust be one of the following values:\n\n- `unicode_emoji` : In this namespace, `emoji_code` will be a\n  dash-separated hex encoding of the sequence of Unicode codepoints\n  that define this emoji in the Unicode specification.\n\n- `realm_emoji` : In this namespace, `emoji_code` will be the ID of\n  the uploaded [custom emoji](/help/custom-emoji).\n\n- `zulip_extra_emoji` : These are special emoji included with Zulip.\n  In this namespace, `emoji_code` will be the name of the emoji (e.g.\n  "zulip").\n\n**Changes**: New in Zulip 5.0 (feature level 86).\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['away', 'status_text', 'emoji_name', 'emoji_code', 'reaction_type'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'UserStatus' })

export type UserStatus = Schema.Schema.Type<typeof UserStatusSchema>

export const DraftSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The unique ID of the draft.\n',
        readOnly: true,
      }),
    ),
    type: Schema.Literals(['', 'stream', 'private']).annotate({
      description:
        'The type of the draft. Either unaddressed (empty string), `"stream"`,\nor `"private"` (for one-on-one and group direct messages).\n',
    }),
    to: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'An array of the tentative target audience IDs. For channel\nmessages, this should contain exactly 1 ID, the ID of the\ntarget channel. For direct messages, this should be an array\nof target user IDs. For unaddressed drafts, this is ignored,\nand clients should send an empty array.\n',
    }),
    topic: Schema.String.annotate({
      description:
        'For channel message drafts, the tentative topic name. For direct\nor unaddressed messages, this will be ignored and should ideally\nbe the empty string. Should not contain null bytes.\n',
    }),
    content: Schema.String.annotate({
      description: 'The body of the draft. Should not contain null bytes.\n',
    }),
    timestamp: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'A Unix timestamp (seconds only) representing when the draft was\nlast edited. When creating a draft, this key need not be present\nand it will be filled in automatically by the server.\n',
        jsonSchemaExamples: [1595479019],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'type', 'to', 'topic', 'content', 'timestamp'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A dictionary for representing a message draft.\n' })
  .annotate({ identifier: 'Draft' })

export type Draft = Schema.Schema.Type<typeof DraftSchema>

export const NavigationViewSchema = Schema.StructWithRest(
  Schema.Struct({
    fragment: Schema.String.annotate({
      description:
        'A unique identifier for the view, used to determine navigation\nbehavior when clicked.\n\nClients should use this value to navigate to the corresponding URL hash.\n',
      jsonSchemaExamples: ['narrow/is/alerted'],
    }),
    is_pinned: Schema.Boolean.annotate({
      description:
        'Determines whether the view appears directly in the sidebar or\nis hidden in the "More Views" menu.\n\n- `true` - Pinned and visible in the sidebar.\n- `false` - Hidden and accessible via the "More Views" menu.\n',
      jsonSchemaExamples: [true],
    }),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The user-facing name for custom navigation views. Omit this\nfield for built-in views.\n',
        jsonSchemaExamples: ['Alert Words'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['fragment', 'is_pinned', 'name'].includes(key)),
    ),
  )
  .annotate({
    description:
      "Represents a user's personal configuration for a specific\nnavigation view (displayed most visibly at the top of the web\napplication's left sidebar).\n\nNavigation views can be either an override to the default\nbehavior of a built-in view, or a custom view.\n\n**Changes**: New in Zulip 11.0 (feature level 390).\n",
  })
  .annotate({ identifier: 'NavigationView' })

export type NavigationView = Schema.Schema.Type<typeof NavigationViewSchema>

export const SavedSnippetSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The unique ID of the saved snippet.\n',
      }),
    ),
    title: Schema.optionalKey(
      Schema.String.annotate({ description: 'The title of the saved snippet.\n' }),
    ),
    content: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The content of the saved snippet in [Zulip-flavored Markdown](/help/format-your-message-using-markdown) format.\n\nClients should insert this content into a message when using\na saved snippet.\n',
      }),
    ),
    date_created: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The UNIX timestamp for when the saved snippet was created, in\nUTC seconds.\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'title', 'content', 'date_created'].includes(key)),
    ),
  )
  .annotate({ description: 'Object containing the details of the saved snippet.\n' })
  .annotate({ identifier: 'SavedSnippet' })

export type SavedSnippet = Schema.Schema.Type<typeof SavedSnippetSchema>

export const ScheduledMessageBaseSchema = Schema.StructWithRest(
  Schema.Struct({
    scheduled_message_id: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The unique ID of the scheduled message, which can be used to\nmodify or delete the scheduled message.\n\nThis is different from the unique ID that the message will have\nafter it is sent.\n',
    }),
    type: Schema.Literals(['stream', 'private']).annotate({
      description: 'The type of the scheduled message. Either `"stream"` or `"private"`.\n',
    }),
    to: Schema.Union([
      Schema.Number.check(Schema.isInt()),
      Schema.Array(Schema.Number.check(Schema.isInt())),
    ]).annotate({
      description:
        "The scheduled message's tentative target audience.\n\nFor channel messages, it will be the unique ID of the target\nchannel. For direct messages, it will be an array with the\ntarget users' IDs.\n",
    }),
    topic: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Only present if `type` is `"stream"`.\n\nThe topic for the channel message.\n',
      }),
    ),
    content: Schema.String.annotate({
      description:
        "The content/body of the scheduled message, in [Zulip-flavored Markdown](/help/format-your-message-using-markdown) format.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n",
    }),
    rendered_content: Schema.String.annotate({
      description: 'The content/body of the scheduled message rendered in HTML.\n',
    }),
    scheduled_delivery_timestamp: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The UNIX timestamp for when the message will be sent\nby the server, in UTC seconds.\n',
      jsonSchemaExamples: [1595479019],
    }),
    failed: Schema.Boolean.annotate({
      description:
        'Whether the server has tried to send the scheduled message\nand it failed to successfully send.\n\nClients that support unscheduling and editing scheduled messages\nshould display scheduled messages with `"failed": true` with an\nindicator that the server failed to send the message at the\nscheduled time, so that the user is aware of the failure and can\nget the content of the scheduled message.\n\n**Changes**: New in Zulip 7.0 (feature level 181).\n',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'scheduled_message_id',
          'type',
          'to',
          'topic',
          'content',
          'rendered_content',
          'scheduled_delivery_timestamp',
          'failed',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Object containing details of the scheduled message.\n' })
  .annotate({ identifier: 'ScheduledMessageBase' })

export type ScheduledMessageBase = Schema.Schema.Type<typeof ScheduledMessageBaseSchema>

export const ScheduledMessageSchema = (() => {
  const M0 = ScheduledMessageBaseSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      scheduled_message_id: Schema.optionalKey(Schema.Unknown),
      type: Schema.optionalKey(Schema.Unknown),
      to: Schema.optionalKey(Schema.Unknown),
      topic: Schema.optionalKey(Schema.Unknown),
      content: Schema.optionalKey(Schema.Unknown),
      rendered_content: Schema.optionalKey(Schema.Unknown),
      scheduled_delivery_timestamp: Schema.optionalKey(Schema.Unknown),
      failed: Schema.optionalKey(Schema.Unknown),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'scheduled_message_id',
          'type',
          'to',
          'topic',
          'content',
          'rendered_content',
          'scheduled_delivery_timestamp',
          'failed',
        ].includes(key),
      ),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ScheduledMessage' })

export type ScheduledMessage = Schema.Schema.Type<typeof ScheduledMessageSchema>

export const ReminderSchema = Schema.StructWithRest(
  Schema.Struct({
    reminder_id: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The unique ID of the reminder, which can be used to\ndelete the reminder.\n\nThis is different from the unique ID that the message would have\nafter being sent.\n',
    }),
    type: Schema.Literal('private').annotate({
      description: 'The type of the reminder. Always set to `"private"`.\n',
    }),
    to: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Contains the ID of the user who scheduled the reminder,\nand to which the reminder will be sent.\n',
    }),
    content: Schema.String.annotate({
      description:
        "The content/body of the reminder, in [Zulip-flavored Markdown](/help/format-your-message-using-markdown) format.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n",
    }),
    rendered_content: Schema.String.annotate({
      description: 'The content/body of the reminder rendered in HTML.\n',
    }),
    scheduled_delivery_timestamp: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The UNIX timestamp for when the message will be sent\nby the server, in UTC seconds.\n',
      jsonSchemaExamples: [1595479019],
    }),
    failed: Schema.Boolean.annotate({
      description:
        'Whether the server has tried to send the reminder\nand it failed to successfully send.\n\nClients that support unscheduling reminders\nshould display scheduled messages with `"failed": true` with an\nindicator that the server failed to send the message at the\nscheduled time, so that the user is aware of the failure and can\nget the content of the scheduled message.\n',
    }),
    reminder_target_message_id: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the message that the reminder is created for.\n',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'reminder_id',
          'type',
          'to',
          'content',
          'rendered_content',
          'scheduled_delivery_timestamp',
          'failed',
          'reminder_target_message_id',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Object containing details of the scheduled message.\n' })
  .annotate({ identifier: 'Reminder' })

export type Reminder = Schema.Schema.Type<typeof ReminderSchema>

export const GroupPermissionSettingSchema = Schema.StructWithRest(
  Schema.Struct({
    require_system_group: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the setting can only be set to a system user group.\n',
      }),
    ),
    allow_internet_group: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the setting can be set to `role:internet` system group.\n',
      }),
    ),
    allow_nobody_group: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the setting can be set to `role:nobody` system group.\n',
      }),
    ),
    allow_everyone_group: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether the setting can be set to `role:everyone` system group.\n\nIf false, guest users cannot exercise this permission even if they are part of\nthe [group-setting value](/api/group-setting-values) for this setting.\n',
      }),
    ),
    default_group_name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Name of the default system group for the setting.\n\nFor some group settings, this can be `"group_creator"`. In that\ncase, the default for the setting is an anonymous group whose\nonly member is the group\'s creator.\n\nFor some channel settings, this can be `"channel_creator"`.\nIn that case:\n\n- If the channel\'s [`creator_id`][channel-response] is not `null`, default for the\n  setting is an anonymous group with the channel creator as\n  the only member.\n- If the channel\'s [`creator_id`][channel-response] is `null`, default for the setting\n  is `role:nobody` system group.\n\n**Changes**: In Zulip 12.0 (feature level 427), renamed\n`"stream_creator_or_nobody"` value to `"channel_creator"`.\n\n[channel-response]: /api/get-stream-by-id#response\n',
      }),
    ),
    default_for_system_groups: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Name of the default group for the setting for system groups.\n\nThis is non-null only for group-level settings.\n',
      }),
    ),
    allowed_system_groups: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'An array of names of system groups to which the setting can\nbe set to.\n\nIf the list is empty, the setting can be set to system groups\nbased on the other boolean fields.\n\n**Changes**: New in Zulip 8.0 (feature level 225).\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'require_system_group',
          'allow_internet_group',
          'allow_nobody_group',
          'allow_everyone_group',
          'default_group_name',
          'default_for_system_groups',
          'allowed_system_groups',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Configuration for a group permission setting specifying the groups\nto which the setting can be set to and the default values for the\nsetting.\n\n**Changes**: Removed `allow_owners_group` field in Zulip 10.0 (feature level 326), as we now\nsupport anonymous user groups. Previously, the `role:owners` system group was\nnot offered when `allow_owners_group` was false.\n\nRemoved unnecessary `id_field_name` field in Zulip 10.0 (feature level 326). Previously,\nthis always had the value of `"{setting_name}_id"`; it was an internal implementation\ndetail of the server not intended to be included in the API.\n',
  })
  .annotate({ identifier: 'GroupPermissionSetting' })

export type GroupPermissionSetting = Schema.Schema.Type<typeof GroupPermissionSettingSchema>

export const UserBaseSchema = Schema.Struct({
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The unique ID of the user.\n' }),
  ),
  delivery_email: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The user's real email address. This value will be `null` if you cannot\naccess user's real email address. For bot users, this field is always\nset to the real email of the bot, because bot users always have\n`email_address_visibility` set to everyone.\n\n**Changes**: Prior to Zulip 7.0 (feature level 163), this field was\npresent only when `email_address_visibility` was restricted and you had\naccess to the user's real email. As of this feature level, this field\nis always present, including the case when `email_address_visibility`\nis set to everyone (and therefore not restricted).\n",
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Zulip API email address of the user or bot.\n\nIf you do not have permission to view the email address of the target user,\nthis will be a fake email address that is usable for the Zulip API but nothing else.\n',
    }),
  ),
  full_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Full name of the user or bot, used for all display purposes.\n',
    }),
  ),
  date_joined: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time when the user joined. For users imported from other\napplications and users created via the API, this is set to the\naccount creation time until the user logs in for the first time,\nafter which it is updated to that login time.\n\nFor imported users, clients can use the `is_imported_stub` flag\nto determine how to display this field: when `is_imported_stub`\nis `true`, the user has not yet logged in and this value is the\naccount creation time during import; when `is_imported_stub` is\n`false`, this value reflects when the user first logged in.\n\n**Changes**: Starting with Zulip 12.0 (feature level 475),\nthis field is updated when an imported stub user or a user created\nvia the API logs in for the first time.\n',
    }),
  ),
  is_active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A boolean specifying whether the user account has been deactivated.\n',
    }),
  ),
  is_owner: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A boolean specifying whether the user is an organization owner.\nIf true, `is_admin` will also be true.\n\n**Changes**: New in Zulip 3.0 (feature level 8).\n',
    }),
  ),
  is_admin: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A boolean specifying whether the user is an organization administrator.\n',
    }),
  ),
  is_guest: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A boolean specifying whether the user is a guest user.\n',
    }),
  ),
  is_bot: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A boolean specifying whether the user is a bot or full account.\n',
    }),
  ),
  bot_type: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        "An integer describing the type of bot:\n\n- `null` if the user isn't a bot.\n- `1` for a `Generic` bot.\n- `2` for an `Incoming webhook` bot.\n- `3` for an `Outgoing webhook` bot.\n- `4` for an `Embedded` bot.\n",
    }),
  ),
  bot_owner_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        "If the user is a bot (i.e. `is_bot` is true), then `bot_owner_id`\nis the user ID of the bot's owner (usually, whoever created the bot).\n\nWill be `null` for legacy bots that do not have an owner.\n\n**Changes**: New in Zulip 3.0 (feature level 1). In previous\nversions, there was a `bot_owner` field containing the email\naddress of the bot's owner.\n",
    }),
  ),
  role: Schema.optionalKey(
    Schema.Literals([100, 200, 300, 400, 600]).annotate({
      description:
        '[Organization-level role](/api/roles-and-permissions) of the user.\nPossible values are:\n\n- 100 = Organization owner\n- 200 = Organization administrator\n- 300 = Organization moderator\n- 400 = Member\n- 600 = Guest\n\n**Changes**: New in Zulip 4.0 (feature level 59).\n',
    }),
  ),
  timezone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The IANA identifier of the user's [profile time zone](/help/change-your-timezone),\nwhich is used primarily to display the user's local time to other users.\n",
    }),
  ),
  avatar_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "URL for the user's avatar.\n\nWill be `null` if the `client_gravatar`\nquery parameter was set to `true`, the current user has access to\nthis user's real email address, and this user's avatar is hosted by\nthe Gravatar provider (i.e. this user has never uploaded an avatar).\n\n**Changes**: Before Zulip 7.0 (feature level 163), access to a\nuser's real email address was a realm-level setting. As of this\nfeature level, `email_address_visibility` is a user setting.\n\nIn Zulip 3.0 (feature level 18), if the client has the\n`user_avatar_url_field_optional` capability, this will be missing at\nthe server's sole discretion.\n",
    }),
  ),
  avatar_version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "Version for the user's avatar. Used for cache-busting requests\nfor the user's avatar. Clients generally shouldn't need to use this;\nmost avatar URLs sent by Zulip will already end with `?v={avatar_version}`.\n",
    }),
  ),
  is_imported_stub: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether this user object is a stub account imported from\nanother chat system. Stub accounts are used to represent the senders\nfor imported messages. Stub accounts can be converted to regular Zulip\naccounts when the user starts using Zulip, preserving that imported\nuser's message history.\n\n**Changes**: New in Zulip 12.0 (feature level 433).\n",
      jsonSchemaExamples: [false],
    }),
  ),
  is_deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A boolean specifying whether the user has been permanently\ndeleted. Deleted users are a subset of deactivated users\n(`is_active=false`) who have had their account data removed.\n\nThis field is only present when `true`.\n\n**Changes**: New in Zulip 12.0 (feature level 490).\n',
    }),
  ),
})
  .annotate({
    description:
      'A dictionary containing basic data on a given Zulip user.\n\n**Changes**: Removed `is_billing_admin` field in Zulip 10.0 (feature level 363), as it was\nreplaced by the `can_manage_billing_group` realm setting.\n',
  })
  .annotate({ identifier: 'UserBase' })

export type UserBase = Schema.Schema.Type<typeof UserBaseSchema>

export const ProfileDataSchema = Schema.Record(
  Schema.String,
  Schema.StructWithRest(
    Schema.Struct({
      value: Schema.optionalKey(
        Schema.String.annotate({
          description: "User's personal value for this custom profile field.\n",
        }),
      ),
      rendered_value: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The `value` rendered in HTML. Will only be present for\ncustom profile field types that support Markdown rendering.\n\nThis user-generated HTML content should be rendered\nusing the same CSS and client-side security protections\nas are used for message content.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n",
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['value', 'rendered_value'].includes(key)),
      ),
    )
    .annotate({
      description:
        '`{id}`: Object with data about what value the user filled in the custom\nprofile field with that ID.\n',
    }),
)
  .annotate({
    description:
      "Only present if `is_bot` is false; bots can't have custom profile fields.\n\nA dictionary containing custom profile field data for the user. Each entry\nmaps the integer ID of a custom profile field in the organization to a\ndictionary containing the user's data for that field. Generally the data\nincludes just a single `value` key; for those custom profile fields\nsupporting Markdown, a `rendered_value` key will also be present.\n",
  })
  .annotate({ identifier: 'ProfileData' })

export type ProfileData = Schema.Schema.Type<typeof ProfileDataSchema>

export const UserSchema = (() => {
  const M0 = UserBaseSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      user_id: Schema.optionalKey(Schema.Unknown),
      delivery_email: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
      email: Schema.optionalKey(Schema.Unknown),
      full_name: Schema.optionalKey(Schema.Unknown),
      date_joined: Schema.optionalKey(Schema.Unknown),
      is_active: Schema.optionalKey(Schema.Unknown),
      is_owner: Schema.optionalKey(Schema.Unknown),
      is_admin: Schema.optionalKey(Schema.Unknown),
      is_guest: Schema.optionalKey(Schema.Unknown),
      is_bot: Schema.optionalKey(Schema.Unknown),
      bot_type: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
      bot_owner_id: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
      role: Schema.optionalKey(Schema.Unknown),
      timezone: Schema.optionalKey(Schema.Unknown),
      avatar_url: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
      avatar_version: Schema.optionalKey(Schema.Unknown),
      is_imported_stub: Schema.optionalKey(Schema.Unknown),
      is_deleted: Schema.optionalKey(Schema.Unknown),
      profile_data: Schema.optionalKey(ProfileDataSchema),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'user_id',
          'delivery_email',
          'email',
          'full_name',
          'date_joined',
          'is_active',
          'is_owner',
          'is_admin',
          'is_guest',
          'is_bot',
          'bot_type',
          'bot_owner_id',
          'role',
          'timezone',
          'avatar_url',
          'avatar_version',
          'is_imported_stub',
          'is_deleted',
          'profile_data',
        ].includes(key),
      ),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'User' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const ProfileDataUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the custom profile field to update.\n',
    }),
    value: Schema.Union([
      Schema.NullOr(Schema.String).annotate({
        description:
          'A string value that matches the [type of the custom profile\nfield](/help/custom-profile-fields#profile-field-types), e.g., if the\nprofile field type is a link then the string must be a URL.\n',
      }),
      Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'An array of integer user IDs, which is for the **Users** type of\n[custom profile field](/help/custom-profile-fields#profile-field-types).\n',
      }),
    ]).annotate({
      description:
        'The new value for the user of the specified custom profile field.\n\nIf null, then any value already set for the specified custom\nprofile field will be removed.\n',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'value'].includes(key))),
  )
  .annotate({ identifier: 'ProfileDataUpdate' })

export type ProfileDataUpdate = Schema.Schema.Type<typeof ProfileDataUpdateSchema>

export const ChannelFolderSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The unique ID of the channel folder.\n',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the channel folder.\n' }),
    ),
    order: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'This value determines in which order the channel folder should be\ndisplayed in the UI. The value is 0 indexed, and a channel folder with\na lower value should be displayed before channel folders with higher\nvalues.\n\n**Changes**: New in Zulip 11.0 (feature level 414).\n',
      }),
    ),
    date_created: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'The UNIX timestamp for when the channel folder was created,\nin UTC seconds.\n',
      }),
    ),
    creator_id: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description: 'The ID of the user who created the channel folder.\n',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The description of the channel folder. Can be an empty string.\n\nSee [Markdown message formatting](/api/message-formatting) for details\non Zulip's HTML format.\n",
      }),
    ),
    rendered_description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The description of the channel folder rendered as HTML, intended to be\nused for UI that displays the channel folder description.\n\nClients should use the standard Zulip rendered_markdown CSS when\ndisplaying this content so that emoji, LaTeX, and other syntax work\ncorrectly. And any client-side security logic for user-generated\nmessage content should be applied when displaying this HTML as though\nit were the body of a Zulip message.\n',
      }),
    ),
    is_archived: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the channel folder is archived or not.\n' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'name',
          'order',
          'date_created',
          'creator_id',
          'description',
          'rendered_description',
          'is_archived',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: "Object containing the channel folder's attributes.\n" })
  .annotate({ identifier: 'ChannelFolder' })

export type ChannelFolder = Schema.Schema.Type<typeof ChannelFolderSchema>

export const JsonResponseBaseSchema = Schema.Struct({
  result: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'JsonResponseBase' })

export type JsonResponseBase = Schema.Schema.Type<typeof JsonResponseBaseSchema>

export const JsonSuccessBaseSchema = (() => {
  const M0 = JsonResponseBaseSchema
  const M1 = Schema.Struct({
    result: Schema.Literal('success'),
    msg: Schema.String,
    ignored_parameters_unsupported: Schema.optionalKey(IgnoredParametersUnsupportedSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description:
      '**Changes**: As of Zulip 7.0 (feature level 167), if any\nparameters sent in the request are not supported by this\nendpoint, a successful JSON response will include an\n[`ignored_parameters_unsupported`][ignored_params] array.\n\nA typical successful JSON response may look like:\n\n[ignored_params]: /api/rest-error-handling#ignored-parameters\n',
  })
  .annotate({ identifier: 'JsonSuccessBase' })

export type JsonSuccessBase = Schema.Schema.Type<typeof JsonSuccessBaseSchema>

export const JsonSuccessSchema = (() => {
  const M0 = JsonSuccessBaseSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Unknown),
      msg: Schema.optionalKey(Schema.Unknown),
      ignored_parameters_unsupported: Schema.optionalKey(Schema.Unknown),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['result', 'msg', 'ignored_parameters_unsupported'].includes(key),
        ),
      ),
    )
    .annotate({ jsonSchemaExamples: [{ msg: '', result: 'success' }] })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'JsonSuccess' })

export type JsonSuccess = Schema.Schema.Type<typeof JsonSuccessSchema>

export const IgnoredParametersBaseSchema = (() => {
  const M0 = JsonResponseBaseSchema
  const M1 = Schema.Struct({
    result: Schema.Literal('success'),
    msg: Schema.String,
    ignored_parameters_unsupported: Schema.optionalKey(IgnoredParametersUnsupportedSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'IgnoredParametersBase' })

export type IgnoredParametersBase = Schema.Schema.Type<typeof IgnoredParametersBaseSchema>

export const IgnoredParametersSuccessSchema = (() => {
  const M0 = IgnoredParametersBaseSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Unknown),
      msg: Schema.optionalKey(Schema.Unknown),
      ignored_parameters_unsupported: Schema.optionalKey(Schema.Unknown),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['result', 'msg', 'ignored_parameters_unsupported'].includes(key),
      ),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description:
      '**Changes**: The [`ignored_parameters_unsupported`][ignored_params]\narray was added as a possible return value for all REST API endpoint\nJSON success responses in Zulip 7.0 (feature level 167).\n\nPreviously, it was added to\n[`POST /users/me/subscriptions/properties`](/api/update-subscription-settings)\nin Zulip 5.0 (feature level 111) and to\n[`PATCH /realm/user_settings_defaults`](/api/update-realm-user-settings-defaults)\nin Zulip 5.0 (feature level 96). The feature was introduced in Zulip 5.0\n(feature level 78) as a return value for the\n[`PATCH /settings`](/api/update-settings) endpoint.\n\nA typical successful JSON response with ignored parameters may look like:\n\n[ignored_params]: /api/rest-error-handling#ignored-parameters\n',
    jsonSchemaExamples: [
      {
        ignored_parameters_unsupported: ['invalid_param_1', 'invalid_param_2'],
        msg: '',
        result: 'success',
      },
    ],
  })
  .annotate({ identifier: 'IgnoredParametersSuccess' })

export type IgnoredParametersSuccess = Schema.Schema.Type<typeof IgnoredParametersSuccessSchema>

export const ApiKeyResponseSchema = (() => {
  const M0 = JsonSuccessBaseSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Unknown),
      msg: Schema.optionalKey(Schema.Unknown),
      ignored_parameters_unsupported: Schema.optionalKey(Schema.Unknown),
      api_key: Schema.String.annotate({
        description: 'The API key that can be used to authenticate as the requested user.\n',
      }),
      email: Schema.String.annotate({
        description: 'The email address of the user who owns the API key.\n',
      }),
      user_id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The unique ID of the user who owns the API key.\n\n**Changes**: New in Zulip 7.0 (feature level 171).\n',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'result',
            'msg',
            'ignored_parameters_unsupported',
            'api_key',
            'email',
            'user_id',
          ].includes(key),
        ),
      ),
    )
    .annotate({
      jsonSchemaExamples: [
        {
          api_key: 'gjA04ZYcqXKalvYMA8OeXSfzUOLrtbZv',
          email: 'iago@zulip.com',
          msg: '',
          result: 'success',
          user_id: 5,
        },
      ],
    })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ApiKeyResponse' })

export type ApiKeyResponse = Schema.Schema.Type<typeof ApiKeyResponseSchema>

export const CodedErrorBaseSchema = (() => {
  const M0 = JsonResponseBaseSchema
  const M1 = Schema.Struct({
    result: Schema.Literal('error'),
    msg: Schema.String,
    code: Schema.String.annotate({ description: 'A string that identifies the error.\n' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'CodedErrorBase' })

export type CodedErrorBase = Schema.Schema.Type<typeof CodedErrorBaseSchema>

export const CodedErrorSchema = (() => {
  const M0 = CodedErrorBaseSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Unknown),
      msg: Schema.optionalKey(Schema.Unknown),
      code: Schema.optionalKey(Schema.Unknown),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['result', 'msg', 'code'].includes(key)),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'CodedError' })

export type CodedError = Schema.Schema.Type<typeof CodedErrorSchema>

export const BadEventQueueIdErrorSchema = (() => {
  const M0 = CodedErrorBaseSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Unknown),
      msg: Schema.optionalKey(Schema.Unknown),
      code: Schema.optionalKey(Schema.Unknown),
      queue_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The string that identifies the invalid event queue.\n',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['result', 'msg', 'code', 'queue_id'].includes(key)),
      ),
    )
    .annotate({
      jsonSchemaExamples: [
        {
          code: 'BAD_EVENT_QUEUE_ID',
          msg: 'Bad event queue ID: fb67bf8a-c031-47cc-84cf-ed80accacda8',
          queue_id: 'fb67bf8a-c031-47cc-84cf-ed80accacda8',
          result: 'error',
        },
      ],
    })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'BadEventQueueIdError' })

export type BadEventQueueIdError = Schema.Schema.Type<typeof BadEventQueueIdErrorSchema>

export const InvalidMessageErrorSchema = (() => {
  const M0 = CodedErrorBaseSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Unknown),
      msg: Schema.optionalKey(Schema.Unknown),
      code: Schema.optionalKey(Schema.Unknown),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['result', 'msg', 'code'].includes(key)),
      ),
    )
    .annotate({
      jsonSchemaExamples: [{ msg: 'Invalid message(s)', code: 'BAD_REQUEST', result: 'error' }],
    })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'InvalidMessageError' })

export type InvalidMessageError = Schema.Schema.Type<typeof InvalidMessageErrorSchema>

export const InvalidChannelErrorSchema = (() => {
  const M0 = CodedErrorBaseSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Unknown),
      msg: Schema.optionalKey(Schema.Unknown),
      code: Schema.optionalKey(Schema.Unknown),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['result', 'msg', 'code'].includes(key)),
      ),
    )
    .annotate({
      jsonSchemaExamples: [{ msg: 'Invalid channel ID', code: 'BAD_REQUEST', result: 'error' }],
    })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'InvalidChannelError' })

export type InvalidChannelError = Schema.Schema.Type<typeof InvalidChannelErrorSchema>

export const NonExistingChannelNameErrorSchema = (() => {
  const M0 = CodedErrorBaseSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Unknown),
      msg: Schema.optionalKey(Schema.Unknown),
      code: Schema.optionalKey(Schema.Unknown),
      stream: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The name of the channel that could not be found.\n',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['result', 'msg', 'code', 'stream'].includes(key)),
      ),
    )
    .annotate({
      jsonSchemaExamples: [
        {
          code: 'STREAM_DOES_NOT_EXIST',
          msg: "Channel 'nonexistent' does not exist",
          result: 'error',
          stream: 'nonexistent',
        },
      ],
    })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'NonExistingChannelNameError' })

export type NonExistingChannelNameError = Schema.Schema.Type<
  typeof NonExistingChannelNameErrorSchema
>

export const NonExistingChannelIdErrorSchema = (() => {
  const M0 = CodedErrorBaseSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Unknown),
      msg: Schema.optionalKey(Schema.Unknown),
      code: Schema.optionalKey(Schema.Unknown),
      stream_id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The channel ID that could not be found.\n',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['result', 'msg', 'code', 'stream_id'].includes(key)),
      ),
    )
    .annotate({
      jsonSchemaExamples: [
        {
          code: 'STREAM_DOES_NOT_EXIST',
          msg: "Channel with ID '9' does not exist",
          result: 'error',
          stream_id: 9,
        },
      ],
    })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'NonExistingChannelIdError' })

export type NonExistingChannelIdError = Schema.Schema.Type<typeof NonExistingChannelIdErrorSchema>

export const InvalidApiKeyErrorSchema = (() => {
  const M0 = CodedErrorSchema
  const M1 = Schema.Unknown.annotate({
    description:
      '### Invalid API key\n\nA typical failed JSON response for when the API key is invalid.\n',
    jsonSchemaExamples: [{ code: 'INVALID_API_KEY', msg: 'Invalid API key', result: 'error' }],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'InvalidApiKeyError' })

export type InvalidApiKeyError = Schema.Schema.Type<typeof InvalidApiKeyErrorSchema>

export const InvitationFailedErrorSchema = (() => {
  const M0 = CodedErrorBaseSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Unknown),
      msg: Schema.optionalKey(Schema.Unknown),
      code: Schema.optionalKey(Schema.Unknown),
      errors: Schema.optionalKey(
        Schema.Array(Schema.Array(Schema.Union([Schema.String, Schema.Boolean]))).annotate({
          description:
            'An array of arrays of length 3, where each inner array consists of (a) an email\naddress that was skipped while sending invitations, (b) the corresponding error\nmessage, and (c) a boolean which is `true` when the email address already uses Zulip\nand the corresponding user is deactivated in the organization.\n',
        }),
      ),
      sent_invitations: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'A boolean specifying whether any invitations were sent.\n',
        }),
      ),
      daily_limit_reached: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'A boolean specifying whether the limit on the number of invitations that can\nbe sent in the organization in a day has been reached.\n',
        }),
      ),
      license_limit_reached: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'A boolean specifying whether the organization have enough unused Zulip licenses\nto invite specified number of users.\n',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'result',
          'msg',
          'code',
          'errors',
          'sent_invitations',
          'daily_limit_reached',
          'license_limit_reached',
        ].includes(key),
      ),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'InvitationFailedError' })

export type InvitationFailedError = Schema.Schema.Type<typeof InvitationFailedErrorSchema>

export const MissingArgumentErrorSchema = (() => {
  const M0 = CodedErrorBaseSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Unknown),
      msg: Schema.optionalKey(Schema.Unknown),
      code: Schema.optionalKey(Schema.Unknown),
      var_name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'It contains the information about the missing parameter.\n',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['result', 'msg', 'code', 'var_name'].includes(key)),
      ),
    )
    .annotate({
      description:
        '### Missing request parameter\n\nA typical failed JSON response for when a required request parameter\nis not supplied.\n\nThe value of `var_name` contains information about the missing parameter.\n',
      jsonSchemaExamples: [
        {
          code: 'REQUEST_VARIABLE_MISSING',
          msg: "Missing 'content' argument",
          result: 'error',
          var_name: 'content',
        },
      ],
    })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'MissingArgumentError' })

export type MissingArgumentError = Schema.Schema.Type<typeof MissingArgumentErrorSchema>

export const IncompatibleParametersErrorSchema = (() => {
  const M0 = CodedErrorBaseSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Unknown),
      msg: Schema.optionalKey(Schema.Unknown),
      code: Schema.optionalKey(Schema.Unknown),
      parameters: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A string containing the parameters, separated by commas,\nthat are incompatible.\n',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['result', 'msg', 'code', 'parameters'].includes(key)),
      ),
    )
    .annotate({
      description:
        '### Incompatible request parameters\n\nA typical failed JSON response for when two or more, optional\nparameters are supplied that are incompatible with each other.\n\nThe value of `parameters` in the response is string containing\nthe parameters, separated by commas, that are incompatible.\n',
      jsonSchemaExamples: [
        {
          code: 'BAD_REQUEST',
          msg: 'Unsupported parameter combination: object_id, object_name',
          result: 'error',
          parameters: 'object_id, object_name',
        },
      ],
    })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'IncompatibleParametersError' })

export type IncompatibleParametersError = Schema.Schema.Type<
  typeof IncompatibleParametersErrorSchema
>

export const UserNotAuthorizedErrorSchema = (() => {
  const M0 = CodedErrorSchema
  const M1 = Schema.Unknown.annotate({
    description:
      '### User not authorized for query\n\nA typical failed JSON response for when the user is not authorized for\na query.\n',
    jsonSchemaExamples: [
      { code: 'BAD_REQUEST', msg: 'User not authorized for this query', result: 'error' },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'UserNotAuthorizedError' })

export type UserNotAuthorizedError = Schema.Schema.Type<typeof UserNotAuthorizedErrorSchema>

export const UserDeactivatedErrorSchema = (() => {
  const M0 = CodedErrorSchema
  const M1 = Schema.Unknown.annotate({
    description:
      "### User account deactivated\n\nA typical failed json response for when user's account is deactivated.\n\n**Changes**: As of Zulip 5.0 (feature level 76), these errors use the\nHTTP 401 status code. Before this feature level, they used the HTTP 403\nstatus code.\n",
    jsonSchemaExamples: [
      { code: 'USER_DEACTIVATED', msg: 'Account is deactivated', result: 'error' },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'UserDeactivatedError' })

export type UserDeactivatedError = Schema.Schema.Type<typeof UserDeactivatedErrorSchema>

export const RateLimitedErrorSchema = (() => {
  const M0 = CodedErrorBaseSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Unknown),
      msg: Schema.optionalKey(Schema.Unknown),
      code: Schema.optionalKey(Schema.Unknown),
      'retry-after': Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'How many seconds the client must wait before making\nadditional requests.\n',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['result', 'msg', 'code', 'retry-after'].includes(key)),
      ),
    )
    .annotate({
      description:
        '### Rate limit exceeded\n\nA typical failed JSON response for when a rate limit is exceeded.\nZulip sets a few [HTTP response headers][rate-limit-headers]\nto help with preventing rate limit errors.\n\nThe value of `retry-after` in the response indicates how many\nseconds the client must wait before making additional requests.\n\n**Changes**: Before Zulip 4.0 (feature level 36), the `code` key\nwas not present in rate limit errors.\n\n[rate-limit-headers]: /api/http-headers#rate-limiting-response-headers\n',
      jsonSchemaExamples: [
        {
          code: 'RATE_LIMIT_HIT',
          msg: 'API usage exceeded rate limit',
          result: 'error',
          'retry-after': 28.706807374954224,
        },
      ],
    })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'RateLimitedError' })

export type RateLimitedError = Schema.Schema.Type<typeof RateLimitedErrorSchema>

export const RealmDeactivatedErrorSchema = (() => {
  const M0 = CodedErrorSchema
  const M1 = Schema.Unknown.annotate({
    description:
      "### Realm deactivated\n\nA typical failed json response for when user's organization is deactivated.\n\n**Changes**: As of Zulip 5.0 (feature level 76), these errors use the\nHTTP 401 status code. Before this feature level, they used the HTTP 403\nstatus code.\n",
    jsonSchemaExamples: [
      { code: 'REALM_DEACTIVATED', msg: 'This organization is deactivated', result: 'error' },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'RealmDeactivatedError' })

export type RealmDeactivatedError = Schema.Schema.Type<typeof RealmDeactivatedErrorSchema>

export const InvalidPushDeviceTokenErrorSchema = (() => {
  const M0 = CodedErrorSchema
  const M1 = Schema.Unknown.annotate({
    description:
      '## Invalid push device token\n\nA typical failed JSON response for when the push device token is not\nrecognized by the Zulip server:\n',
    jsonSchemaExamples: [
      { code: 'INVALID_PUSH_DEVICE_TOKEN', msg: 'Device not recognized', result: 'error' },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'InvalidPushDeviceTokenError' })

export type InvalidPushDeviceTokenError = Schema.Schema.Type<
  typeof InvalidPushDeviceTokenErrorSchema
>

export const InvalidRemotePushDeviceTokenErrorSchema = (() => {
  const M0 = CodedErrorSchema
  const M1 = Schema.Unknown.annotate({
    description:
      '## Invalid push device token\n\nA typical failed JSON response for when the push device token is not recognized\nby the push notification bouncer:\n',
    jsonSchemaExamples: [
      {
        code: 'INVALID_REMOTE_PUSH_DEVICE_TOKEN',
        msg: 'Device not recognized by the push bouncer',
        result: 'error',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'InvalidRemotePushDeviceTokenError' })

export type InvalidRemotePushDeviceTokenError = Schema.Schema.Type<
  typeof InvalidRemotePushDeviceTokenErrorSchema
>

export const NoActivePushDeviceErrorSchema = (() => {
  const M0 = CodedErrorSchema
  const M1 = Schema.Unknown.annotate({
    description:
      '## No active push device\n\nA typical failed JSON response for when no registered device is available\nfor the user (and `push_account_id`) to receive a push notification.\n',
    jsonSchemaExamples: [
      { code: 'NO_ACTIVE_PUSH_DEVICE', msg: 'No active registered push device', result: 'error' },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'NoActivePushDeviceError' })

export type NoActivePushDeviceError = Schema.Schema.Type<typeof NoActivePushDeviceErrorSchema>

export const FailedToConnectBouncerErrorSchema = (() => {
  const M0 = CodedErrorSchema
  const M1 = Schema.Unknown.annotate({
    description:
      '## Failed to connect bouncer\n\nA typical failed JSON response for when a network error occurs\nwhile the server attempts to connect to the bouncer server.\n',
    jsonSchemaExamples: [
      {
        code: 'FAILED_TO_CONNECT_BOUNCER',
        msg: 'Network error while connecting to Zulip push notification service.',
        result: 'error',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'FailedToConnectBouncerError' })

export type FailedToConnectBouncerError = Schema.Schema.Type<
  typeof FailedToConnectBouncerErrorSchema
>

export const InternalBouncerServerErrorSchema = (() => {
  const M0 = CodedErrorSchema
  const M1 = Schema.Unknown.annotate({
    description:
      '## Internal bouncer server error\n\nA typical failed JSON response for when a 5xx error occurs on the bouncer server.\n',
    jsonSchemaExamples: [
      {
        code: 'INTERNAL_SERVER_ERROR_ON_BOUNCER',
        msg: 'Internal server error on Zulip push notification service, retry later.',
        result: 'error',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'InternalBouncerServerError' })

export type InternalBouncerServerError = Schema.Schema.Type<typeof InternalBouncerServerErrorSchema>

export const PushNotificationAdminActionRequiredErrorSchema = (() => {
  const M0 = CodedErrorSchema
  const M1 = Schema.Unknown.annotate({
    description:
      '## Admin action required\n\nA typical failed JSON response for when there is a push notification\nconfiguration issue on the server, such as invalid credentials,\nan expired plan, or an unregistered organization. Admin action is required.\n',
    jsonSchemaExamples: [
      {
        code: 'ADMIN_ACTION_REQUIRED',
        msg: 'Push notification configuration issue on server, contact the server administrator or retry later.',
        result: 'error',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'PushNotificationAdminActionRequiredError' })

export type PushNotificationAdminActionRequiredError = Schema.Schema.Type<
  typeof PushNotificationAdminActionRequiredErrorSchema
>

export const EventTypesSchema = Schema.Array(Schema.String)
  .annotate({
    description:
      'A JSON-encoded array indicating which types of events you\'re interested\nin. Values that you might find useful include:\n\n- **message** (messages)\n- **subscription** (changes in your subscriptions)\n- **realm_user** (changes to users in the organization and\n  their properties, such as their name).\n\nIf you do not specify this parameter, you will receive all\nevents, and have to filter out the events not relevant to\nyour client in your client code. For most applications, one\nis only interested in messages, so one specifies:\n`"event_types": ["message"]`\n\nEvent types not supported by the server are ignored, in order to simplify\nthe implementation of client apps that support multiple server versions.\n',
    jsonSchemaExamples: [['message']],
  })
  .annotate({ identifier: 'Event_types' })

export type EventTypes = Schema.Schema.Type<typeof EventTypesSchema>

export const NarrowSchema = Schema.Array(Schema.Array(Schema.String))
  .pipe(Schema.withDecodingDefault(Effect.succeed([])))
  .annotate({
    description:
      'A JSON-encoded array of arrays of length 2 indicating the\n[narrow filter(s)](/api/construct-narrow) for which you\'d\nlike to receive events for.\n\nFor example, to receive events for direct messages (including\ngroup direct messages) received by the user, one can use\n`"narrow": [["is", "dm"]]`.\n\nUnlike the API for [fetching messages](/api/get-messages),\nthis narrow parameter is simply a filter on messages that the\nuser receives through their channel subscriptions (or because\nthey are a recipient of a direct message).\n\nThis means that a client that requests a `narrow` filter of\n`[["channel", "Denmark"]]` will receive events for new messages\nsent to that channel while the user is subscribed to that\nchannel. The client will not receive any message events at all\nif the user is not subscribed to `"Denmark"`.\n\nNewly created bot users are not usually subscribed to any\nchannels, so bots using this API need to be\n[subscribed](/api/subscribe) to any channels whose messages\nyou\'d like them to process using this endpoint.\n\nSee the `all_public_streams` parameter for how to process all\npublic channel messages in an organization.\n\n**Changes**: See [changes section](/api/construct-narrow#changes)\nof search/narrow filter documentation.\n',
    jsonSchemaExamples: [[['channel', 'Denmark']]],
  })
  .annotate({ identifier: 'Narrow' })

export type Narrow = Schema.Schema.Type<typeof NarrowSchema>

export const AllPublicChannelsSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
)
  .annotate({
    description:
      "Whether you would like to request message events from all public\nchannels. Useful for workflow bots that you'd like to see all new messages\nsent to public channels. (You can also subscribe the user to private channels).\n",
    jsonSchemaExamples: [true],
  })
  .annotate({ identifier: 'AllPublicChannels' })

export type AllPublicChannels = Schema.Schema.Type<typeof AllPublicChannelsSchema>

export const RequiredContentSchema = Schema.String.annotate({
  description:
    'The content of the message.\n\nClients should use the `max_message_length` returned by the\n[`POST /register`](/api/register-queue) endpoint to determine\nthe maximum message size.\n',
  jsonSchemaExamples: ['Hello'],
}).annotate({ identifier: 'RequiredContent' })

export type RequiredContent = Schema.Schema.Type<typeof RequiredContentSchema>

export const OptionalContentSchema = Schema.String.annotate({
  description:
    "The updated content of the target message.\n\nClients should use the `max_message_length` returned by the\n[`POST /register`](/api/register-queue) endpoint to determine\nthe maximum message size.\n\nNote that a message's content and channel cannot be changed at the\nsame time, so sending both `content` and `stream_id` parameters will\nthrow an error.\n",
  jsonSchemaExamples: ['Hello'],
}).annotate({ identifier: 'OptionalContent' })

export type OptionalContent = Schema.Schema.Type<typeof OptionalContentSchema>

export const HistoryPublicToSubscribersSchema = Schema.Boolean.annotate({
  description:
    "Whether the channel's message history should be available to\nnewly subscribed members, or users can only access messages\nthey actually received while subscribed to the channel.\n\nCorresponds to the shared history option for\n[private channels](/help/channel-permissions#private-channels).\n",
  jsonSchemaExamples: [false],
}).annotate({ identifier: 'HistoryPublicToSubscribers' })

export type HistoryPublicToSubscribers = Schema.Schema.Type<typeof HistoryPublicToSubscribersSchema>

export const PrincipalsSchema = Schema.Union([
  Schema.Array(Schema.String),
  Schema.Array(Schema.Number.check(Schema.isInt())),
])
  .annotate({
    description:
      'A list of user IDs (preferred) or Zulip API email\naddresses of the users to be subscribed to or unsubscribed\nfrom the channels specified in the `subscriptions` parameter.\n\nIf not provided, then the requesting user/bot will be\nsubscribed/unsubscribed from the specified channels.\n\n**Changes**: Before Zulip 3.0 (feature level 9), only the\nZulip API email address string format was supported.\n',
    jsonSchemaExamples: [[11]],
  })
  .annotate({ identifier: 'Principals' })

export type Principals = Schema.Schema.Type<typeof PrincipalsSchema>

export const ReactionTypeSchema = Schema.String.annotate({
  description:
    'A string indicating the type of emoji. Each emoji `reaction_type`\nhas an independent namespace for values of `emoji_code`.\n\nIf an API client is adding/removing a vote on an existing reaction,\nit should pass this parameter using the value the server provided\nfor the existing reaction for specificity. Supported values:\n\n- `unicode_emoji` : In this namespace, `emoji_code` will be a\n  dash-separated hex encoding of the sequence of Unicode codepoints\n  that define this emoji in the Unicode specification.\n\n- `realm_emoji` : In this namespace, `emoji_code` will be the ID of\n  the uploaded [custom emoji](/help/custom-emoji).\n\n- `zulip_extra_emoji` : These are special emoji included with Zulip.\n  In this namespace, `emoji_code` will be the name of the emoji (e.g.\n  "zulip").\n\n**Changes**: In Zulip 3.0 (feature level 2), this parameter became\noptional for [custom emoji](/help/custom-emoji);\npreviously, this endpoint assumed `unicode_emoji` if this\nparameter was not specified.\n',
  jsonSchemaExamples: ['unicode_emoji'],
}).annotate({ identifier: 'ReactionType' })

export type ReactionType = Schema.Schema.Type<typeof ReactionTypeSchema>

export const EmojiCodeSchema = Schema.String.annotate({
  description:
    'A unique identifier, defining the specific emoji codepoint requested,\nwithin the namespace of the `reaction_type`.\n\nFor most API clients, you won\'t need this, but it\'s important\nfor Zulip apps to handle rare corner cases when\nadding/removing votes on an emoji reaction added previously by\nanother user.\n\nIf the existing reaction was added when the Zulip server was\nusing a previous version of the emoji data mapping between\nUnicode codepoints and human-readable names, sending the\n`emoji_code` in the data for the original reaction allows the\nZulip server to correctly interpret your upvote as an upvote\nrather than a reaction with a "different" emoji.\n',
  jsonSchemaExamples: ['1f419'],
}).annotate({ identifier: 'EmojiCode' })

export type EmojiCode = Schema.Schema.Type<typeof EmojiCodeSchema>

export const MessageRetentionDaysSchema = Schema.Union([
  Schema.String,
  Schema.Number.check(Schema.isInt()),
])
  .annotate({
    description:
      'Number of days that messages sent to this channel will be stored\nbefore being automatically deleted by the [message retention\npolicy](/help/message-retention-policy). Two special string format\nvalues are supported:\n\n- `"realm_default"`: Return to the organization-level setting.\n- `"unlimited"`: Retain messages forever.\n\n**Changes**: Prior to Zulip 5.0 (feature level 91), retaining\nmessages forever was encoded using `"forever"` instead of\n`"unlimited"`.\n\nNew in Zulip 3.0 (feature level 17).\n',
    jsonSchemaExamples: ['20'],
  })
  .annotate({ identifier: 'MessageRetentionDays' })

export type MessageRetentionDays = Schema.Schema.Type<typeof MessageRetentionDaysSchema>

export const SendNewSubscriptionMessagesSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(true)),
)
  .annotate({
    description:
      'Whether any other users newly subscribed via this request should be\nsent a direct message, from Notification Bot, notifying them about their\nnew subscription.\n\nNo direct messages are sent for any channels that are created as part of\nthis request, regardless of the value of this parameter.\n\nThe server will never send direct messages when the total number of users\nwho were subscribed to channels in this request was more than the value\nof `max_bulk_subscription_messages`, which is available in the [`POST\n/register`](/api/register-queue) response.\n\n**Changes**: Before Zulip 11.0 (feature level 397), new subscribers\nwere always sent a Notification Bot direct message, which was unduly\nexpensive when bulk-subscribing thousands of users to a channel.\n',
    jsonSchemaExamples: [true],
  })
  .annotate({ identifier: 'SendNewSubscriptionMessages' })

export type SendNewSubscriptionMessages = Schema.Schema.Type<
  typeof SendNewSubscriptionMessagesSchema
>

export const LinkifierPatternSchema = Schema.String.annotate({
  description:
    'The [Python regular\nexpression](https://docs.python.org/3/howto/regex.html) that should\ntrigger the linkifier.\n',
  jsonSchemaExamples: ['#(?P<id>[0-9]+)'],
}).annotate({ identifier: 'LinkifierPattern' })

export type LinkifierPattern = Schema.Schema.Type<typeof LinkifierPatternSchema>

export const LinkifierURLTemplateSchema = Schema.String.annotate({
  description:
    "The [RFC 6570](https://www.rfc-editor.org/rfc/rfc6570.html)\ncompliant URL template used for the link.\nIf you used named groups in `pattern`, you can insert their\ncontent here with `{name_of_group}`.\n\n**Changes**: New in Zulip 7.0 (feature level 176). This replaced\nthe `url_format_string` parameter, which was a format string in which\nnamed groups' content could be inserted with `%(name_of_group)s`.\n",
  jsonSchemaExamples: ['https://github.com/zulip/zulip/issues/{id}'],
}).annotate({ identifier: 'LinkifierURLTemplate' })

export type LinkifierURLTemplate = Schema.Schema.Type<typeof LinkifierURLTemplateSchema>

export const SubscriptionPropertySchema = Schema.Literals([
  'color',
  'is_muted',
  'in_home_view',
  'pin_to_top',
  'desktop_notifications',
  'audible_notifications',
  'push_notifications',
  'email_notifications',
  'wildcard_mentions_notify',
  'web_left_sidebar_topics_order',
])
  .annotate({
    description:
      'One of the channel properties described below:\n\n- `"color"`: The hex value of the user\'s display color for the channel.\n\n- `"is_muted"`: Whether the channel is [muted](/help/mute-a-channel).<br>\n  **Changes**: As of Zulip 6.0 (feature level 139), updating either\n  `"is_muted"` or `"in_home_view"` generates two [subscription update\n  events](/api/get-events#subscription-update), one for each property,\n  that are sent to clients. Prior to this feature level, updating either\n  property only generated a subscription update event for\n  `"in_home_view"`. <br>\n  Prior to Zulip 2.1.0, this feature was represented\n  by the more confusingly named `"in_home_view"` (with the\n  opposite value: `in_home_view=!is_muted`); for\n  backwards-compatibility, modern Zulip still accepts that property.\n\n- `"pin_to_top"`: Whether to pin the channel at the top of the channel list.\n\n- `"desktop_notifications"`: Whether to show desktop notifications\n  for all messages sent to the channel.\n\n- `"audible_notifications"`: Whether to play a sound\n  notification for all messages sent to the channel.\n\n- `"push_notifications"`: Whether to trigger a mobile push\n  notification for all messages sent to the channel.\n\n- `"email_notifications"`: Whether to trigger an email\n  notification for all messages sent to the channel.\n\n- `"wildcard_mentions_notify"`: Whether wildcard mentions trigger\n  notifications as though they were personal mentions in this channel.\n\n- `"web_left_sidebar_topics_order"`: Whether the web/desktop\n  application\'s left sidebar lists the channel\'s resolved topics\n  after its unresolved ones: 0 to follow the user\'s\n  `web_left_sidebar_topics_order` setting, 1 for all topics in\n  order of recent activity, 2 for resolved topics after unresolved\n  topics.<br>\n  **Changes**: New in Zulip 14.0 (feature level 525).\n',
    jsonSchemaExamples: ['pin_to_top'],
  })
  .annotate({ identifier: 'SubscriptionProperty' })

export type SubscriptionProperty = Schema.Schema.Type<typeof SubscriptionPropertySchema>

export const SubscriptionPropertyValueSchema = Schema.Union([
  Schema.Boolean.annotate({ description: 'The new boolean value for the specified property.\n' }),
  Schema.Number.check(Schema.isInt()).annotate({
    description: 'The new integer value for the specified property.\n',
  }),
  Schema.String.annotate({
    description: "The hex value of the user's display color for the channel.\n",
  }),
])
  .annotate({
    description:
      'The new value of the property being modified.\n\nIf the property is `"color"`, then `value` is a string\nrepresenting the hex value of the user\'s display\ncolor for the channel. If the property is\n`"web_left_sidebar_topics_order"`, then `value` is an integer.\nFor all other above properties, `value` is a boolean.\n\n**Changes**: Integer values are new in Zulip 14.0 (feature level 525).\n',
    jsonSchemaExamples: ['true'],
  })
  .annotate({ identifier: 'SubscriptionPropertyValue' })

export type SubscriptionPropertyValue = Schema.Schema.Type<typeof SubscriptionPropertyValueSchema>

export const UserGroupIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const QueueIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ChannelIdInPathParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const ClientGravatarParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
  ),
)
export const MessageIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const UserIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const MutedUserIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const IncludeSubscribersParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['true', 'false', 'partial']).pipe(
      Schema.withDecodingDefaultType(Effect.succeed('false')),
    ),
  ),
)
export const IncludeCustomProfileFieldsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
  ),
)
export const DirectMemberOnlyParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const ChannelFolderIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const BotIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const CustomProfileFieldIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)

export const BasicAuthSecurityScheme = {
  type: 'http',
  scheme: 'basic',
  description:
    "Basic authentication, with the user's email as the username, and the API\nkey as the password. The API key can be fetched using the\n`/fetch_api_key` or `/dev_fetch_api_key` endpoints.\n",
}

export const UpdateUserRequestBody = {
  required: false,
  content: {
    'application/x-www-form-urlencoded': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            full_name: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The user's full name.\n\n**Changes**: Removed unnecessary JSON-encoding of this parameter in\nZulip 5.0 (feature level 106).\n",
                jsonSchemaExamples: ['NewName'],
              }),
            ),
            role: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'New [role](/api/roles-and-permissions) for the user. Roles are encoded as:\n\n- Organization owner: 100\n- Organization administrator: 200\n- Organization moderator: 300\n- Member: 400\n- Guest: 600\n\nOnly organization owners can add or remove the owner role.\n\nThe owner role cannot be removed from the only organization owner.\n\n**Changes**: New in Zulip 3.0 (feature level 8), replacing the previous\npair of `is_admin` and `is_guest` boolean parameters. Organization moderator\nrole added in Zulip 4.0 (feature level 60).\n',
                jsonSchemaExamples: [400],
              }),
            ),
            profile_data: Schema.optionalKey(
              Schema.Array(ProfileDataUpdateSchema).annotate({
                description:
                  'An array of objects describing updates to the [custom profile\nfield](/help/custom-profile-fields) data for the user.\n',
                jsonSchemaExamples: [
                  [
                    { id: 4, value: '0' },
                    { id: 5, value: '1909-04-05' },
                  ],
                ],
              }),
            ),
            new_email: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'New email address for the user. Requires the user making the request\nto be an organization owner and additionally have the `.can_change_user_emails`\nspecial permission.\n\n**Changes**: New in Zulip 10.0 (feature level 285).\n',
                jsonSchemaExamples: ['username@example.com'],
              }),
            ),
          }),
        ),
      ),
      encoding: {
        role: { contentType: 'application/json' },
        profile_data: { contentType: 'application/json' },
      },
    },
  },
}

export const SimpleSuccessResponse = {
  description: 'Success.',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(JsonSuccessSchema)) },
  },
}
export const SuccessIgnoredParametersResponse = {
  description: 'Success.',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(IgnoredParametersSuccessSchema)),
    },
  },
}
