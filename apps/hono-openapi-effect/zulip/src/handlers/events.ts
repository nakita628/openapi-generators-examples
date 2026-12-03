import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  EventIdSchemaSchema,
  EventTypeSchemaSchema,
  AttachmentSchema,
  BasicChannelSchema,
  BasicBotSchema,
  BotSchema,
  CustomProfileFieldSchema,
  OnboardingStepSchema,
  RealmAuthenticationMethodSchema,
  RealmEmojiSchema,
  RealmDomainSchema,
  RealmPlaygroundSchema,
  RealmExportSchema,
  UserGroupSchema,
  GroupSettingValueSchema,
  SubscriptionSchema,
  DefaultChannelGroupSchema,
  EmojiReactionEventSchema,
  MessagesEventSchema,
  ModernPresenceFormatSchema,
  DraftSchema,
  NavigationViewSchema,
  SavedSnippetSchema,
  ScheduledMessageSchema,
  ReminderSchema,
  UserSchema,
  ChannelFolderSchema,
  JsonSuccessBaseSchema,
  BadEventQueueIdErrorSchema,
  SimpleSuccessResponse,
} from '../components'

export const eventsHandler = new Hono()
  .get(
    '/events',
    describeRoute({
      operationId: 'get-events',
      summary: 'Get events from an event queue',
      tags: ['real_time_events'],
      description:
        'This endpoint allows you to receive new events from\n[a registered event queue](/api/register-queue).\n\nLong-lived clients should use the\n`event_queue_longpoll_timeout_seconds` property returned by\n`POST /register` as the client-side HTTP request timeout for\ncalls to this endpoint. It is guaranteed to be higher than\nheartbeat timeout and should be respected by clients to\navoid breaking when heartbeat timeout increases.\n',
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = JsonSuccessBaseSchema
                    const M1 = Schema.StructWithRest(
                      Schema.Struct({
                        result: Schema.optionalKey(Schema.Unknown),
                        msg: Schema.optionalKey(Schema.Unknown),
                        ignored_parameters_unsupported: Schema.optionalKey(Schema.Unknown),
                        events: Schema.optionalKey(
                          Schema.Array(
                            Schema.Union([
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('alert_words')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  alert_words: Schema.optionalKey(
                                    Schema.Array(Schema.String).annotate({
                                      description:
                                        'An array of strings, where each string is an alert word (or phrase)\nconfigured by the user.\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'alert_words'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    "Event sent to a user's clients when that user's set of configured\n[alert words](/help/dm-mention-alert-notifications#alert-words) have changed.\n",
                                  jsonSchemaExamples: [
                                    { type: 'alert_words', alert_words: ['alert_word'], id: 0 },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('user_settings')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('update')),
                                  property: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description: 'Name of the changed setting.\n',
                                    }),
                                  ),
                                  value: Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Boolean,
                                      Schema.Number.check(Schema.isInt()),
                                      Schema.String,
                                    ]).annotate({
                                      description: 'New value of the changed setting.\n',
                                    }),
                                  ),
                                  language_name: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'Present only if the setting to be changed is\n`default_language`. Contains the name of the\nnew default language in English.\n',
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
                                        'type',
                                        'op',
                                        'property',
                                        'value',
                                        'language_name',
                                      ].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    "Event sent to a user's clients when that user's settings have changed.\n\n**Changes**: In Zulip 12.0 (feature level 439), the deprecated, legacy\n`update_display_settings` and `update_global_notifications` event types\nwere removed entirely. All clients should be using this event type for\nupdates to a user's settings.\n\nNew in Zulip 5.0 (feature level 89), replaced and deprecated the\n`update_display_settings` and `update_global_notifications` event types.\n",
                                  jsonSchemaExamples: [
                                    {
                                      type: 'user_settings',
                                      op: 'update',
                                      property: 'high_contrast_mode',
                                      value: false,
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('realm_user')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('update')),
                                  person: Schema.optionalKey(
                                    Schema.Union([
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          user_id: Schema.optionalKey(
                                            Schema.Number.check(Schema.isInt()).annotate({
                                              description: 'The ID of modified user.\n',
                                            }),
                                          ),
                                          full_name: Schema.optionalKey(
                                            Schema.String.annotate({
                                              description: 'The new full name for the user.\n',
                                            }),
                                          ),
                                        }),
                                        [Schema.Record(Schema.String, Schema.Unknown)],
                                      )
                                        .check(
                                          Schema.makeFilter((input) =>
                                            Object.keys(input).every((key) =>
                                              ['user_id', 'full_name'].includes(key),
                                            ),
                                          ),
                                        )
                                        .annotate({
                                          description: 'When a user changes their full name.\n',
                                        }),
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          user_id: Schema.optionalKey(
                                            Schema.Number.check(Schema.isInt()).annotate({
                                              description:
                                                'The ID of the user who is affected by this change.\n',
                                            }),
                                          ),
                                          avatar_url: Schema.optionalKey(
                                            Schema.String.annotate({
                                              description:
                                                'The URL of the new avatar for the user.\n',
                                            }),
                                          ),
                                          avatar_source: Schema.optionalKey(
                                            Schema.String.annotate({
                                              description:
                                                'The new avatar data source type for the user. Valid values are:\n\n- "G" = Hosted by Gravatar\n- "J" = Generated using Jdenticon\n- "U" = Uploaded by user\n\n**Changes**: The "J" value is new in Zulip 12.0 (feature level 466).\n',
                                            }),
                                          ),
                                          avatar_url_medium: Schema.optionalKey(
                                            Schema.String.annotate({
                                              description:
                                                'The new medium-size avatar URL for user.\n',
                                            }),
                                          ),
                                          avatar_version: Schema.optionalKey(
                                            Schema.Number.check(Schema.isInt()).annotate({
                                              description:
                                                "The version number for the user's avatar. This is useful\nfor cache-busting.\n",
                                            }),
                                          ),
                                        }),
                                        [Schema.Record(Schema.String, Schema.Unknown)],
                                      )
                                        .check(
                                          Schema.makeFilter((input) =>
                                            Object.keys(input).every((key) =>
                                              [
                                                'user_id',
                                                'avatar_url',
                                                'avatar_source',
                                                'avatar_url_medium',
                                                'avatar_version',
                                              ].includes(key),
                                            ),
                                          ),
                                        )
                                        .annotate({
                                          description: 'When a user changes their avatar.\n',
                                        }),
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          user_id: Schema.optionalKey(
                                            Schema.Number.check(Schema.isInt()).annotate({
                                              description: 'The ID of modified user.\n',
                                            }),
                                          ),
                                          email: Schema.optionalKey(
                                            Schema.String.annotate({
                                              description:
                                                'The Zulip API email of the user.\n\n**Deprecated**: This field will be removed in a future\nrelease as it is redundant with the `user_id`.\n',
                                              jsonSchemaDeprecated: true,
                                            }),
                                          ),
                                          timezone: Schema.optionalKey(
                                            Schema.String.annotate({
                                              description:
                                                'The IANA identifier of the new profile time zone for the user.\n',
                                            }),
                                          ),
                                        }),
                                        [Schema.Record(Schema.String, Schema.Unknown)],
                                      )
                                        .check(
                                          Schema.makeFilter((input) =>
                                            Object.keys(input).every((key) =>
                                              ['user_id', 'email', 'timezone'].includes(key),
                                            ),
                                          ),
                                        )
                                        .annotate({
                                          description:
                                            'When a user changes their [profile time zone](/help/change-your-timezone).\n',
                                        }),
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          user_id: Schema.optionalKey(
                                            Schema.Number.check(Schema.isInt()).annotate({
                                              description:
                                                'The ID of the user/bot whose owner has changed.\n',
                                            }),
                                          ),
                                          bot_owner_id: Schema.optionalKey(
                                            Schema.Number.check(Schema.isInt()).annotate({
                                              description: 'The user ID of the new bot owner.\n',
                                            }),
                                          ),
                                        }),
                                        [Schema.Record(Schema.String, Schema.Unknown)],
                                      )
                                        .check(
                                          Schema.makeFilter((input) =>
                                            Object.keys(input).every((key) =>
                                              ['user_id', 'bot_owner_id'].includes(key),
                                            ),
                                          ),
                                        )
                                        .annotate({
                                          description: 'When the owner of a bot changes.\n',
                                        }),
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          user_id: Schema.optionalKey(
                                            Schema.Number.check(Schema.isInt()).annotate({
                                              description:
                                                'The ID of the user affected by this change.\n',
                                            }),
                                          ),
                                          role: Schema.optionalKey(
                                            Schema.Literals([100, 200, 300, 400, 600]).annotate({
                                              description:
                                                'The new [role](/api/roles-and-permissions) of the user.\n',
                                            }),
                                          ),
                                        }),
                                        [Schema.Record(Schema.String, Schema.Unknown)],
                                      )
                                        .check(
                                          Schema.makeFilter((input) =>
                                            Object.keys(input).every((key) =>
                                              ['user_id', 'role'].includes(key),
                                            ),
                                          ),
                                        )
                                        .annotate({
                                          description:
                                            'When the [role](/help/user-roles) of a user changes.\n',
                                        }),
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          user_id: Schema.optionalKey(
                                            Schema.Number.check(Schema.isInt()).annotate({
                                              description:
                                                'The ID of the user affected by this change.\n',
                                            }),
                                          ),
                                          delivery_email: Schema.optionalKey(
                                            Schema.NullOr(Schema.String).annotate({
                                              description:
                                                'The new delivery email of the user.\n\nThis value can be `null` if the affected user\nchanged their `email_address_visibility` setting\nsuch that you cannot access their real email.\n\n**Changes**: Before Zulip 7.0 (feature level 163),\n`null` was not a possible value for this event as\nit was only sent to the affected user when their\nemail address was changed.\n',
                                            }),
                                          ),
                                        }),
                                        [Schema.Record(Schema.String, Schema.Unknown)],
                                      )
                                        .check(
                                          Schema.makeFilter((input) =>
                                            Object.keys(input).every((key) =>
                                              ['user_id', 'delivery_email'].includes(key),
                                            ),
                                          ),
                                        )
                                        .annotate({
                                          description:
                                            "When the value of a user's delivery email as visible to you changes,\neither due to the email address changing or your access to the user's\nemail changing via an update to their `email_address_visibility`\nsetting.\n\n**Changes**: Prior to Zulip 7.0 (feature level 163), this event was\nsent only to the affected user, and this event would only be triggered\nby changing the affected user's delivery email.\n",
                                        }),
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          user_id: Schema.optionalKey(
                                            Schema.Number.check(Schema.isInt()).annotate({
                                              description:
                                                'The ID of the user affected by this change.\n',
                                            }),
                                          ),
                                          custom_profile_field: Schema.optionalKey(
                                            Schema.StructWithRest(
                                              Schema.Struct({
                                                id: Schema.optionalKey(
                                                  Schema.Number.check(Schema.isInt()).annotate({
                                                    description:
                                                      'The ID of the custom profile field which user updated.\n',
                                                  }),
                                                ),
                                                value: Schema.optionalKey(
                                                  Schema.NullOr(Schema.String).annotate({
                                                    description:
                                                      "User's personal value for this custom profile field,\nor `null` if unset.\n",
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
                                                  Object.keys(input).every((key) =>
                                                    ['id', 'value', 'rendered_value'].includes(key),
                                                  ),
                                                ),
                                              )
                                              .annotate({
                                                description:
                                                  'Object containing details about the custom\nprofile data change.\n',
                                              }),
                                          ),
                                        }),
                                        [Schema.Record(Schema.String, Schema.Unknown)],
                                      )
                                        .check(
                                          Schema.makeFilter((input) =>
                                            Object.keys(input).every((key) =>
                                              ['user_id', 'custom_profile_field'].includes(key),
                                            ),
                                          ),
                                        )
                                        .annotate({
                                          description:
                                            'When the user updates one of their custom profile\nfields.\n',
                                        }),
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          user_id: Schema.optionalKey(
                                            Schema.Number.check(Schema.isInt()).annotate({
                                              description:
                                                'The ID of the user affected by this change.\n',
                                            }),
                                          ),
                                          new_email: Schema.optionalKey(
                                            Schema.String.annotate({
                                              description:
                                                "The new value of `email` for the user. The client\nshould update any data structures associated\nwith this user to use this new value as the\nuser's Zulip API email address.\n",
                                            }),
                                          ),
                                        }),
                                        [Schema.Record(Schema.String, Schema.Unknown)],
                                      )
                                        .check(
                                          Schema.makeFilter((input) =>
                                            Object.keys(input).every((key) =>
                                              ['user_id', 'new_email'].includes(key),
                                            ),
                                          ),
                                        )
                                        .annotate({
                                          description:
                                            "When the Zulip API email address of a user changes,\neither due to the user's email address changing, or\ndue to changes in the user's\n[email address visibility][help-email-visibility].\n\n[help-email-visibility]: /help/configure-email-visibility\n",
                                        }),
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          user_id: Schema.optionalKey(
                                            Schema.Number.check(Schema.isInt()).annotate({
                                              description:
                                                'The ID of the user affected by this change.\n',
                                            }),
                                          ),
                                          is_active: Schema.optionalKey(
                                            Schema.Boolean.annotate({
                                              description:
                                                'A boolean describing whether the user account has been deactivated.\n',
                                            }),
                                          ),
                                        }),
                                        [Schema.Record(Schema.String, Schema.Unknown)],
                                      )
                                        .check(
                                          Schema.makeFilter((input) =>
                                            Object.keys(input).every((key) =>
                                              ['user_id', 'is_active'].includes(key),
                                            ),
                                          ),
                                        )
                                        .annotate({
                                          description:
                                            "When a user is deactivated or reactivated. Only\nusers who can access the modified user under the\norganization's `can_access_all_users_group` policy\nwill receive this event.\n\nClients receiving a deactivation event should\nremove the user from all user groups in their data\nstructures, because deactivated users cannot be\nmembers of groups.\n\n**Changes**: Prior to Zulip 10.0 (feature level\n303), reactivation events were sent to users who\ncould not access the reactivated user due to a\n`can_access_all_users_group` policy. Also,\npreviously, Clients were not required to update\ngroup membership records during user deactivation.\n\nNew in Zulip 8.0 (feature level 222). Previously the server\nsent a `realm_user` event with `op` field set to `remove`\nwhen deactivating a user and a `realm_user` event with `op`\nfield set to `add` when reactivating a user.\n",
                                        }),
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          user_id: Schema.optionalKey(
                                            Schema.Number.check(Schema.isInt()).annotate({
                                              description:
                                                'The ID of the user affected by this change.\n',
                                            }),
                                          ),
                                          is_imported_stub: Schema.optionalKey(
                                            Schema.Boolean.annotate({
                                              description: 'This value is always `false`.',
                                            }),
                                          ),
                                        }),
                                        [Schema.Record(Schema.String, Schema.Unknown)],
                                      )
                                        .check(
                                          Schema.makeFilter((input) =>
                                            Object.keys(input).every((key) =>
                                              ['user_id', 'is_imported_stub'].includes(key),
                                            ),
                                          ),
                                        )
                                        .annotate({
                                          description:
                                            'When an imported user logs into the organization for\nthe first time.\n\n**Changes**: New in Zulip 12.0 (feature level 433).\n',
                                        }),
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          user_id: Schema.optionalKey(
                                            Schema.Number.check(Schema.isInt()).annotate({
                                              description:
                                                'The ID of the user affected by this change.\n',
                                            }),
                                          ),
                                          date_joined: Schema.optionalKey(
                                            Schema.String.annotate({
                                              description:
                                                'The time when the user logged in to their account\nfor the first time.\n',
                                            }),
                                          ),
                                        }),
                                        [Schema.Record(Schema.String, Schema.Unknown)],
                                      )
                                        .check(
                                          Schema.makeFilter((input) =>
                                            Object.keys(input).every((key) =>
                                              ['user_id', 'date_joined'].includes(key),
                                            ),
                                          ),
                                        )
                                        .annotate({
                                          description:
                                            'Sent when the `date_joined` value is updated after an\nimported stub user or a user created via the API logs\nin for the first time.\n\n**Changes**: New in Zulip 12.0 (feature level 475).\n',
                                        }),
                                    ]).annotate({
                                      description:
                                        'Object containing the changed details of the user.\nIt has multiple forms depending on the value changed.\n\n**Changes**: Removed `is_billing_admin` field in Zulip 10.0\n(feature level 363), as it was replaced by the\n`can_manage_billing_group` realm setting.\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'person'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event sent generally to all users who can access the modified\nuser for changes in the set of users or those users metadata.\n\n**Changes**: Prior to Zulip 8.0 (feature level 228), this event\nwas sent to all users in the organization.\n',
                                  jsonSchemaExamples: [
                                    {
                                      type: 'realm_user',
                                      op: 'update',
                                      person: {
                                        avatar_source: 'G',
                                        avatar_url:
                                          'https://secure.gravatar.com/avatar/6d8cad0fd00256e7b40691d27ddfd466?d=identicon&version=3',
                                        avatar_url_medium:
                                          'https://secure.gravatar.com/avatar/6d8cad0fd00256e7b40691d27ddfd466?d=identicon&s=500&version=3',
                                        avatar_version: 3,
                                        user_id: 10,
                                      },
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('subscription')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('add')),
                                  subscriptions: Schema.optionalKey(
                                    Schema.Array(SubscriptionSchema).annotate({
                                      description:
                                        'A list of dictionaries where each dictionary contains\ninformation about one of the subscribed channels.\n\n**Changes**: Removed `email_address` field from the dictionary\nin Zulip 8.0 (feature level 226).\n\nRemoved `role` field from the dictionary\nin Zulip 6.0 (feature level 133).\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'subscriptions'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    "Event sent to a user's clients when that user's channel subscriptions\nhave changed (either the set of subscriptions or their properties).\n",
                                  jsonSchemaExamples: [
                                    {
                                      type: 'subscription',
                                      op: 'add',
                                      subscriptions: [
                                        {
                                          name: 'test',
                                          stream_id: 9,
                                          is_archived: false,
                                          creator_id: null,
                                          description: '',
                                          rendered_description: '',
                                          invite_only: false,
                                          is_web_public: false,
                                          stream_post_policy: 1,
                                          history_public_to_subscribers: true,
                                          first_message_id: null,
                                          folder_id: 1,
                                          is_recently_active: true,
                                          message_retention_days: null,
                                          is_announcement_only: false,
                                          color: '#76ce90',
                                          is_muted: false,
                                          pin_to_top: false,
                                          web_left_sidebar_topics_order: 0,
                                          audible_notifications: null,
                                          desktop_notifications: null,
                                          email_notifications: null,
                                          push_notifications: null,
                                          wildcard_mentions_notify: null,
                                          in_home_view: true,
                                          stream_weekly_traffic: null,
                                          can_add_subscribers_group: 2,
                                          can_remove_subscribers_group: 2,
                                          can_subscribe_group: 2,
                                          subscribers: [10],
                                        },
                                      ],
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('subscription')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('remove')),
                                  subscriptions: Schema.optionalKey(
                                    Schema.Array(
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          stream_id: Schema.optionalKey(
                                            Schema.Number.check(Schema.isInt()).annotate({
                                              description: 'The ID of the channel.\n',
                                            }),
                                          ),
                                          name: Schema.optionalKey(
                                            Schema.String.annotate({
                                              description: 'The name of the channel.\n',
                                            }),
                                          ),
                                        }),
                                        [Schema.Record(Schema.String, Schema.Unknown)],
                                      )
                                        .check(
                                          Schema.makeFilter((input) =>
                                            Object.keys(input).every((key) =>
                                              ['stream_id', 'name'].includes(key),
                                            ),
                                          ),
                                        )
                                        .annotate({
                                          description:
                                            'Dictionary containing details about the unsubscribed channel.\n',
                                        }),
                                    ).annotate({
                                      description:
                                        'A list of dictionaries, where each dictionary contains\ninformation about one of the newly unsubscribed channels.\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'subscriptions'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    "Event sent to a user's clients when that user has been unsubscribed\nfrom one or more channels.\n",
                                  jsonSchemaExamples: [
                                    {
                                      type: 'subscription',
                                      op: 'remove',
                                      subscriptions: [{ name: 'test', stream_id: 9 }],
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('subscription')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('update')),
                                  stream_id: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description:
                                        'The ID of the channel whose subscription details have changed.\n',
                                    }),
                                  ),
                                  property: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'The property of the subscription which has changed. For details on the\nvarious subscription properties that a user can change, see\n[POST /users/me/subscriptions/properties](/api/update-subscription-settings).\n\nClients should generally handle an unknown property received here without\ncrashing, since that will naturally happen when connecting to a Zulip\nserver running a new version that adds a new subscription property.\n\n**Changes**: As of Zulip 6.0 (feature level 139), updates to the `is_muted`\nproperty or the deprecated `in_home_view` property will send two `subscription`\nupdate events, one for each property, to support clients fully migrating to\nuse the `is_muted` property. Prior to this feature level, updates to either\nproperty only sent one event with the deprecated `in_home_view` property.\n',
                                    }),
                                  ),
                                  value: Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Number.check(Schema.isInt()),
                                      Schema.Boolean,
                                      Schema.String,
                                    ]).annotate({
                                      description: 'The new value of the changed property.\n',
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
                                        'type',
                                        'op',
                                        'stream_id',
                                        'property',
                                        'value',
                                      ].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    "Event sent to a user's clients when a property of the user's\nsubscription to a channel has been updated. This event is used\nonly for personal properties like `is_muted` or `pin_to_top`.\nSee the [`stream op: update` event](/api/get-events#stream-update)\nfor updates to global properties of a channel.\n",
                                  jsonSchemaExamples: [
                                    {
                                      op: 'update',
                                      type: 'subscription',
                                      property: 'pin_to_top',
                                      value: true,
                                      stream_id: 11,
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('subscription')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('peer_add')),
                                  stream_ids: Schema.optionalKey(
                                    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                                      description:
                                        'The IDs of channels that have new or updated subscriber data.\n\n**Changes**: New in Zulip 4.0 (feature level 35), replacing\nthe `stream_id` integer.\n',
                                    }),
                                  ),
                                  user_ids: Schema.optionalKey(
                                    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                                      description:
                                        'The IDs of the users who are newly visible as subscribed to\nthe specified channels.\n\n**Changes**: New in Zulip 4.0 (feature level 35), replacing\nthe `user_id` integer.\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'stream_ids', 'user_ids'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    "Event sent when another user subscribes to a channel, or their\nsubscription is newly visible to the current user.\n\nWhen a user subscribes to a channel, the current user will receive this\nevent only if they [have permission to see the channel's subscriber\nlist](/help/channel-permissions). When the current user gains permission\nto see a given channel's subscriber list, they will receive this event\nfor the existing subscriptions to the channel.\n\n**Changes**: Prior to Zulip 8.0 (feature level 220), this event was\nincorrectly not sent to guest users when subscribers to web-public\nchannels and subscribed public channels changed.\n\nPrior to Zulip 8.0 (feature level 205), this event was not sent when\na user gained access to a channel due to their [role\nchanging](/help/user-roles).\n\nPrior to Zulip 6.0 (feature level 134), this event was not sent when a\nprivate channel was made public.\n\nIn Zulip 4.0 (feature level 35), the singular `user_id` and `stream_id`\nintegers included in this event were replaced with plural `user_ids` and\n`stream_ids` integer arrays.\n\nIn Zulip 3.0 (feature level 19), the `stream_id` field was added to\nidentify the channel the user subscribed to, replacing the `name` field.\n",
                                  jsonSchemaExamples: [
                                    {
                                      type: 'subscription',
                                      op: 'peer_add',
                                      stream_ids: [9],
                                      user_ids: [12],
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('subscription')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('peer_remove')),
                                  stream_ids: Schema.optionalKey(
                                    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                                      description:
                                        'The IDs of the channels from which the users have been\nunsubscribed from.\n\nWhen a user is deactivated, the server will send this event\nremoving the user\'s subscriptions before the `realm_user` event\nfor the user\'s deactivation.\n\n**Changes**: Before Zulip 12.0 (feature level 428), this event\nwas incorrectly not sent when deactivating a user subscribed to\narchived channels. Clients supporting older server versions and\nmaintaining peer subscriber data need to remove all channel\nsubscriptions for a user when processing the `realm_user` event\nwith `op="remove"`.\n\n**Changes**: Before Zulip 10.0 (feature level 377), this event\nwas not sent on user deactivation.\n\n**Changes**: New in Zulip 4.0 (feature level 35), replacing\nthe `stream_id` integer.\n',
                                    }),
                                  ),
                                  user_ids: Schema.optionalKey(
                                    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                                      description:
                                        'The IDs of the users who have been unsubscribed.\n\n**Changes**: New in Zulip 4.0 (feature level 35), replacing\nthe `user_id` integer.\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'stream_ids', 'user_ids'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event sent to other users when users have been unsubscribed\nfrom channels. Sent to all users if the channel is public or to only\nthe existing subscribers if the channel is private.\n\n**Changes**: Prior to Zulip 8.0 (feature level 220), this event was\nincorrectly not sent to guest users when subscribers to web-public\nchannels and subscribed public channels changed.\n\nIn Zulip 4.0 (feature level 35), the singular `user_id` and\n`stream_id` integers included in this event were replaced\nwith plural `user_ids` and `stream_ids` integer arrays.\n\nIn Zulip 3.0 (feature level 19), the `stream_id` field was\nadded to identify the channel the user unsubscribed from,\nreplacing the `name` field.\n',
                                  jsonSchemaExamples: [
                                    {
                                      type: 'subscription',
                                      op: 'peer_remove',
                                      stream_ids: [9],
                                      user_ids: [12],
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('message')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  message: Schema.optionalKey(MessagesEventSchema),
                                  flags: Schema.optionalKey(
                                    Schema.Array(Schema.String).annotate({
                                      description:
                                        "The user's [message flags][message-flags] for the message.\n\nClients should inspect the flags field rather than assuming that\nnew messages are unread; [muted users](/api/mute-user), messages\nsent by the current user, and more subtle scenarios can result\nin a new message that the server has already marked as read for\nthe user.\n\n**Changes**: In Zulip 8.0 (feature level 224), the `wildcard_mentioned`\nflag was deprecated in favor of the `stream_wildcard_mentioned` and\n`topic_wildcard_mentioned` flags. The `wildcard_mentioned` flag exists\nfor backwards compatibility with older clients and equals\n`stream_wildcard_mentioned || topic_wildcard_mentioned`. Clients\nsupporting older server versions should treat this field as a previous\nname for the `stream_wildcard_mentioned` flag as topic wildcard mentions\nwere not available prior to this feature level.\n\n[message-flags]: /api/update-message-flags#available-flags\n",
                                    }),
                                  ),
                                  local_message_id: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'For clients supporting\n[local echo](https://zulip.readthedocs.io/en/latest/subsystems/sending-messages.html#local-echo).\nOnly present if [`local_id`](/api/send-message#parameter-local_id) and\n[`queue_id`](/api/send-message#parameter-queue_id) were passed by the\nclient when the message was sent to the server.\n\nThe same unique string-format identifier chosen by the client to identify\nthe locally echoed message (which was the value passed as the `local_id`\nparameter). This lets the client know unambiguously that it should\nreplace the locally echoed message, rather than adding this new message\n(which would be correct if the user had sent the new message from another\ndevice).\n',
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
                                        'type',
                                        'message',
                                        'flags',
                                        'local_message_id',
                                      ].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event type for messages.\n\n**Changes**: In Zulip 3.1 (feature level 26), the\n`sender_short_name` field was removed from message\nobjects.\n',
                                  jsonSchemaExamples: [
                                    {
                                      type: 'message',
                                      message: {
                                        id: 31,
                                        sender_id: 10,
                                        content:
                                          '<p>First message ...<a href="user_uploads/2/ce/2Xpnnwgh8JWKxBXtTfD6BHKV/zulip.txt">zulip.txt</a></p>',
                                        recipient_id: 23,
                                        timestamp: 1594825416,
                                        client: 'test suite',
                                        subject: 'test',
                                        topic_links: [],
                                        is_me_message: false,
                                        reactions: [],
                                        submessages: [],
                                        sender_full_name: 'King Hamlet',
                                        sender_email: 'user10@zulip.testserver',
                                        sender_realm_str: 'zulip',
                                        display_recipient: 'Denmark',
                                        type: 'stream',
                                        stream_id: 1,
                                        avatar_url: null,
                                        content_type: 'text/html',
                                      },
                                      flags: [],
                                      id: 1,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('has_zoom_token')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  value: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description:
                                        'A boolean specifying whether the user has zoom\ntoken or not.\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'value'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    "Event sent to a user's clients when the user completes the OAuth flow\nfor the [Zoom integration](/help/configure-call-provider). Clients need\nto know whether initiating Zoom OAuth is required before creating a Zoom\ncall.\n",
                                  jsonSchemaExamples: [
                                    { type: 'has_zoom_token', value: true, id: 0 },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('has_webex_token')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  value: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description:
                                        'A boolean specifying whether the user has a Webex access token.\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'value'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    "Event sent to a user's clients when the user completes the OAuth flow for\nthe [Webex integration](/help/configure-call-provider). Clients need to\nknow whether initiating Webex OAuth flow is required before creating a\nWebex call.\n",
                                  jsonSchemaExamples: [
                                    { type: 'has_webex_token', value: true, id: 0 },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('has_google_meet_token')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  value: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description:
                                        'A boolean specifying whether the user has a Google Meet access token.\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'value'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    "Event sent to a user's clients when the user completes the OAuth flow\nfor the [Google Meet integration](/help/configure-call-provider).\nClients need to know whether initiating Google Meet OAuth is required\nbefore creating a Google Meet call.\n\n**Changes**: New in Zulip 13.0 (feature level 514).\n",
                                  jsonSchemaExamples: [
                                    { type: 'has_google_meet_token', value: true, id: 0 },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('invites_changed')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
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
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) => ['id', 'type'].includes(key)),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'A simple event sent when the set of invitations changes.\nThis event is sent to organization administrators and the creator of\nthe changed invitation; this tells clients they need to refetch\ndata from `GET /invites` if they are displaying UI containing active\ninvitations.\n\n**Changes**: Before Zulip 8.0 (feature level 209), this event was\nonly sent to organization administrators.\n',
                                  jsonSchemaExamples: [{ type: 'invites_changed', id: 0 }],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('realm_user')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('add')),
                                  person: Schema.optionalKey(UserSchema),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'person'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event sent to all users in a Zulip organization when a new\nuser joins or when a guest user gains access to a user.\nProcessing this event is important to being able to display\nbasic details on other users given only their ID.\n\nIf the current user is a guest whose access to a newly created user\nis limited by a `can_access_all_users_group` policy, and the event\nqueue was registered with the `user_list_incomplete` client\ncapability, then the event queue will not receive an event for such\na new user. If a newly created user is inaccessible to the current\nuser via such a policy, but the client lacks `user_list_incomplete`\nclient capability, then this event will be delivered to the queue,\nwith an "Unknown user" object with the usual format but placeholder\ndata whose only variable content is the user ID.\n\n**Changes**: Before Zulip 8.0 (feature level 232), the\n`user_list_incomplete` client capability did not exist, and so all\nclients whose access to a new user was prevented by\n`can_access_all_users_group` policy would receive a fake "Unknown\nuser" event for such a user.\n\nStarting with Zulip 8.0 (feature level 228),\nthis event is also sent when a guest user gains access to\na user.\n',
                                  jsonSchemaExamples: [
                                    {
                                      type: 'realm_user',
                                      op: 'add',
                                      person: {
                                        email: 'foo@zulip.com',
                                        delivery_email: null,
                                        user_id: 38,
                                        avatar_version: 1,
                                        is_admin: false,
                                        is_owner: false,
                                        is_guest: false,
                                        role: 400,
                                        is_bot: false,
                                        full_name: 'full name',
                                        timezone: '',
                                        is_active: true,
                                        date_joined: '2020-07-15T15:04:02.030833+00:00',
                                        avatar_url:
                                          'https://secure.gravatar.com/avatar/c6b5578d4964bd9c5fae593c6868912a?d=identicon&version=1',
                                        profile_data: {},
                                        is_imported_stub: false,
                                      },
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('realm_user')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('remove')),
                                  person: Schema.optionalKey(
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        user_id: Schema.optionalKey(
                                          Schema.Number.check(Schema.isInt()).annotate({
                                            description: 'The ID of the deactivated user.\n',
                                          }),
                                        ),
                                        full_name: Schema.optionalKey(
                                          Schema.String.annotate({
                                            description:
                                              'The full name of the user.\n\n**Deprecated**: We expect to remove this field in the future.\n',
                                            jsonSchemaDeprecated: true,
                                          }),
                                        ),
                                      }),
                                      [Schema.Record(Schema.String, Schema.Unknown)],
                                    )
                                      .check(
                                        Schema.makeFilter((input) =>
                                          Object.keys(input).every((key) =>
                                            ['user_id', 'full_name'].includes(key),
                                          ),
                                        ),
                                      )
                                      .annotate({
                                        description:
                                          'Object containing details of the deactivated user.\n',
                                      }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'person'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event sent to guest users when they lose access to a user.\n\n**Changes**: As of Zulip 8.0 (feature level 228), this event is no\nlonger deprecated.\n\nIn Zulip 8.0 (feature level 222), this event was deprecated and no\nlonger sent to clients. Prior to this feature level, it was sent to all\nusers in a Zulip organization when a user was deactivated.\n',
                                  jsonSchemaExamples: [
                                    {
                                      type: 'realm_user',
                                      op: 'remove',
                                      person: { user_id: 35, full_name: 'Foo Bot' },
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('presence')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  presences: Schema.optionalKey(
                                    Schema.Record(
                                      Schema.String,
                                      ModernPresenceFormatSchema,
                                    ).annotate({
                                      description:
                                        'Only present for clients that support the `simplified_presence_events`\n[client capability](/api/register-queue#parameter-client_capabilities).\n\nA dictionary mapping user IDs to the presence data (modern\nformat) for the modified user(s). Clients should support\nupdating multiple users in a single event.\n\n**Changes**: New in Zulip 11.0 (feature level 419).\n',
                                    }),
                                  ),
                                  user_id: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description:
                                        'Not present for clients that support the `simplified_presence_events`\n[client capability](/api/register-queue#parameter-client_capabilities).\n\nThe ID of the modified user.\n',
                                    }),
                                  ),
                                  email: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'Not present for clients that support the `simplified_presence_events`\n[client capability](/api/register-queue#parameter-client_capabilities).\n\nThe Zulip API email of the user.\n\n**Deprecated**: This field will be removed in a future\nrelease as it is redundant with the `user_id`.\n',
                                      jsonSchemaDeprecated: true,
                                    }),
                                  ),
                                  server_timestamp: Schema.optionalKey(
                                    Schema.Number.annotate({
                                      description:
                                        "Not present for clients that support the `simplified_presence_events`\n[client capability](/api/register-queue#parameter-client_capabilities).\n\nThe timestamp of when the Zulip server received the user's\npresence as a UNIX timestamp.\n",
                                    }),
                                  ),
                                  presence: Schema.optionalKey(
                                    Schema.Record(
                                      Schema.String,
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          client: Schema.optionalKey(
                                            Schema.String.annotate({
                                              description:
                                                'The client\'s platform name.\n\n**Changes**: Starting with Zulip 7.0 (feature level 178), this\nwill always be `"website"` as the server no longer stores which\nclient submitted presence updates.\n',
                                            }),
                                          ),
                                          status: Schema.optionalKey(
                                            Schema.Literals(['idle', 'active']).annotate({
                                              description:
                                                'The status of the user on this client. Will be either `idle`\nor `active`.\n',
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
                                                'Whether the client is capable of showing mobile/push notifications\nto the user.\n\n**Changes**: Starting with Zulip 7.0 (feature level 178), this\nwill always be `false` as the server no longer stores which\nclient submitted presence updates.\n',
                                            }),
                                          ),
                                        }),
                                        [Schema.Record(Schema.String, Schema.Unknown)],
                                      )
                                        .check(
                                          Schema.makeFilter((input) =>
                                            Object.keys(input).every((key) =>
                                              [
                                                'client',
                                                'status',
                                                'timestamp',
                                                'pushable',
                                              ].includes(key),
                                            ),
                                          ),
                                        )
                                        .annotate({
                                          description:
                                            '`{client_name}`: Object containing the details of the user\'s\npresence.\n\n**Changes**: Starting with Zulip 7.0 (feature level 178), this\nwill always be `"website"` as the server no longer stores which\nclient submitted presence updates.\n\nPreviously, the object key was the client\'s platform name, for\nexample `website` or `ZulipDesktop`.\n',
                                        }),
                                    ).annotate({
                                      description:
                                        'Not present for clients that support the `simplified_presence_events`\n[client capability](/api/register-queue#parameter-client_capabilities).\n\nObject containing the presence data (legacy format) of the modified\nuser.\n',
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
                                        'type',
                                        'presences',
                                        'user_id',
                                        'email',
                                        'server_timestamp',
                                        'presence',
                                      ].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    "Event sent to all users in an organization when a user comes back\nonline after being offline for a while.\n\nIn addition to handling these events, a client that wants to\nmaintain presence data must poll the [main presence\nendpoint](https://zulip.com/api/get-presence). Most updates to\npresence data, refreshing the timestamps of users who are already\nonline, do not appear in the event queue. This design is an\noptimization by allowing those updates to be batched up, because\nthere is no urgency in the information that an already-online user\nis still online.\n\nThese events are provided because when a user transitions from\noffline to online, that is information the client may want to show\npromptly in the UI to avoid showing a confusing state (for example,\nif the newly-online user sends a message or otherwise demonstrates\nthey're online).\n\nIf the client supports the `simplified_presence_events` [client\ncapability](/api/register-queue#parameter-client_capabilities),\nthese events will include the `presences` field, which provides the\nmodified user's presence data in the modern format. Clients are\nstrongly encouraged to implement this client capability, as legacy\nformat support will be removed in a future release.\n\nIf the `CAN_ACCESS_ALL_USERS_GROUP_LIMITS_PRESENCE` server-level\nsetting is set to `true`, then the event is only sent to users\nwho can access the user who came back online.\n\n**Changes**: Prior to Zulip 11.0 (feature level 419), the\n`simplified_presence_events` client capability did not exist.\nTherefore, all events were in the legacy format, and did not\ninclude the `presences` field.\n\nPrior to Zulip 8.0 (feature level 228), this event was sent to all\nusers in the organization.\n",
                                  jsonSchemaExamples: [
                                    {
                                      type: 'presence',
                                      user_id: 10,
                                      email: 'user10@zulip.testserver',
                                      server_timestamp: 1594825445.3200784,
                                      presence: {
                                        website: {
                                          client: 'website',
                                          status: 'idle',
                                          timestamp: 1594825445,
                                          pushable: false,
                                        },
                                      },
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('stream')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('create')),
                                  streams: Schema.optionalKey(
                                    Schema.Array(BasicChannelSchema).annotate({
                                      description:
                                        'Array of objects, each containing\ndetails about the newly added channel(s).\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'streams'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event sent when a new channel is created to users who can see\nthe new channel exists (for private channels, only subscribers and\norganization administrators will receive this event).\n\nThis event is also sent when a user gains access to a channel they\npreviously [could not access](/help/channel-permissions), such as\nwhen their [role](/help/user-roles) changes, a\nprivate channel is made public, or a guest user is subscribed\nto a public (or private) channel.\n\nThis event is also sent when a channel is unarchived but only\nto clients that did not declare the `archived_channels` [client\ncapability][client-capabilities].\n\nNote that organization administrators who are not subscribed will\nnot be able to see content on the channel; just that it exists.\n\n**Changes**: Prior to Zulip 11.0 (feature level 378), this\nevent was sent to all the users who could see the channel when it\nwas unarchived.\n\nPrior to Zulip 8.0 (feature level 220), this event was incorrectly\nnot sent to guest users a web-public channel was created.\n\nPrior to Zulip 8.0 (feature level 205), this event was not sent\nwhen a user gained access to a channel due to their role changing.\n\nPrior to Zulip 8.0 (feature level 192), this event was not sent\nwhen guest users gained access to a public channel by being\nsubscribed.\n\nPrior to Zulip 6.0 (feature level 134), this event was not sent\nwhen a private channel was made public.\n',
                                  jsonSchemaExamples: [
                                    {
                                      type: 'stream',
                                      op: 'create',
                                      streams: [
                                        {
                                          name: 'private',
                                          stream_id: 12,
                                          is_archived: false,
                                          description: '',
                                          rendered_description: '',
                                          date_created: 1691057093,
                                          creator_id: 11,
                                          invite_only: true,
                                          is_web_public: false,
                                          stream_post_policy: 1,
                                          history_public_to_subscribers: false,
                                          first_message_id: null,
                                          folder_id: 1,
                                          is_recently_active: true,
                                          message_retention_days: null,
                                          default_push_notifications: false,
                                          is_announcement_only: false,
                                          can_add_subscribers_group: 2,
                                          can_remove_subscribers_group: 2,
                                          can_subscribe_group: 2,
                                          stream_weekly_traffic: null,
                                          subscriber_count: 0,
                                        },
                                      ],
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('stream')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('delete')),
                                  streams: Schema.optionalKey(
                                    Schema.Array(
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          stream_id: Schema.optionalKey(
                                            Schema.Number.check(Schema.isInt()).annotate({
                                              description: 'ID of the deleted channel.\n',
                                            }),
                                          ),
                                        }),
                                        [Schema.Record(Schema.String, Schema.Unknown)],
                                      ).check(
                                        Schema.makeFilter((input) =>
                                          Object.keys(input).every((key) =>
                                            ['stream_id'].includes(key),
                                          ),
                                        ),
                                      ),
                                    ).annotate({
                                      description:
                                        'Array of objects, each containing ID of the channel that was deleted.\n\n**Changes**: **Deprecated** in Zulip 10.0 (feature level 343)\nand will be removed in a future release. Previously, these\nobjects additionally contained all the standard fields for a\nchannel object.\n',
                                      jsonSchemaDeprecated: true,
                                    }),
                                  ),
                                  stream_ids: Schema.optionalKey(
                                    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                                      description:
                                        'Array containing the IDs of the channels that were deleted.\n\n**Changes**: New in Zulip 10.0 (feature level 343). Previously,\nthese IDs were available only via the legacy `streams` array.\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'streams', 'stream_ids'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event sent when a user loses access to a channel they previously\n[could access](/help/channel-permissions) because they are\nunsubscribed from a private channel or their [role](/help/user-roles)\nhas changed.\n\nThis event is also sent when a channel is archived but only\nto clients that did not declare the `archived_channels` [client\ncapability][client-capabilities].\n\n**Changes**: Prior to Zulip 11.0 (feature level 378), this\nevent was sent to all the users who could see the channel when it\nwas archived.\n\nPrior to Zulip 8.0 (feature level 205), this event was not sent\nwhen a user lost access to a channel due to their role changing.\n\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n',
                                  jsonSchemaExamples: [
                                    {
                                      type: 'stream',
                                      op: 'delete',
                                      streams: [{ stream_id: 1 }, { stream_id: 2 }],
                                      stream_ids: [1, 2],
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('stream')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('update')),
                                  stream_id: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description:
                                        'The ID of the channel whose details have changed.\n',
                                    }),
                                  ),
                                  name: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'The name of the channel whose details have changed.\n',
                                    }),
                                  ),
                                  property: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'The property of the channel which has changed. See\n[GET /streams](/api/get-streams#response) response for details\non the various properties of a channel.\n\nClients should handle an "unknown" property received here without\ncrashing, since that can happen when connecting to a server running a\nnewer version of Zulip with new features.\n',
                                    }),
                                  ),
                                  value: Schema.optionalKey(
                                    Schema.Union([
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          direct_members: Schema.optionalKey(
                                            Schema.Array(
                                              Schema.Number.check(Schema.isInt()),
                                            ).annotate({
                                              description:
                                                'The list of IDs of individual users in the collection of users with this permission.\n',
                                            }),
                                          ),
                                          direct_subgroups: Schema.optionalKey(
                                            Schema.Array(
                                              Schema.Number.check(Schema.isInt()),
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
                                        .annotate({
                                          description:
                                            'If an object, it will be a [group-setting value][setting-values] with these fields:\n\n[setting-values]: /api/group-setting-values\n',
                                        }),
                                      Schema.Number.check(Schema.isInt()),
                                      Schema.Boolean,
                                      Schema.NullOr(Schema.String),
                                    ]).annotate({
                                      description:
                                        'The new value of the changed property.\n\n**Changes**: Starting with Zulip 11.0 (feature level 389),\nthis value can be `null` when a channel is removed from the folder.\n\nStarting with Zulip 10.0 (feature level 320), this\nfield can be an object for `can_remove_subscribers_group` property,\nwhich is a [group-setting value][setting-values], when the setting\nis set to a combination of users and groups.\n\n[setting-values]: /api/group-setting-values\n',
                                    }),
                                  ),
                                  rendered_description: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        "Note: Only present if the changed property was `description`.\n\nThe short description of the channel rendered as HTML, intended to\nbe used when displaying the channel description in a UI.\n\nOne should use the standard Zulip rendered_markdown CSS when\ndisplaying this content so that emoji, LaTeX, and other syntax\nwork correctly. And any client-side security logic for\nuser-generated message content should be applied when displaying\nthis HTML as though it were the body of a Zulip message.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n",
                                    }),
                                  ),
                                  history_public_to_subscribers: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description:
                                        'Note: Only present if the changed property was `invite_only`.\n\nWhether the history of the channel is public to its subscribers.\n\nCurrently always true for public channels (i.e. `"invite_only": false` implies\n`"history_public_to_subscribers": true`), but clients should not make that\nassumption, as we may change that behavior in the future.\n',
                                    }),
                                  ),
                                  is_web_public: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description:
                                        "Note: Only present if the changed property was `invite_only`.\n\nWhether the channel's history is now readable by web-public spectators.\n\n**Changes**: New in Zulip 5.0 (feature level 71).\n",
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
                                        'type',
                                        'op',
                                        'stream_id',
                                        'name',
                                        'property',
                                        'value',
                                        'rendered_description',
                                        'history_public_to_subscribers',
                                        'is_web_public',
                                      ].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event sent to all users who can see that a channel exists\nwhen a property of that channel changes. See\n[GET /streams](/api/get-streams#response) response\nfor details on the various properties of a channel.\n\nThis event is also sent when archiving or unarchiving a\nchannel to all the users who can see that channel exists\nbut only to the clients that declared the `archived_channels`\n[client capability][client-capabilities].\n\n**Changes**: Prior to Zulip 11.0 (feature level 378),\nthis event was never sent when archiving or unarchiving\na channel.\n\nBefore Zulip 9.0 (feature level 256), this event was never\nsent when the `first_message_id` property of a channel was\nupdated because the oldest message that had been sent to it\nchanged.\n\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n',
                                  jsonSchemaExamples: [
                                    {
                                      op: 'update',
                                      type: 'stream',
                                      property: 'invite_only',
                                      value: true,
                                      history_public_to_subscribers: true,
                                      is_web_public: false,
                                      stream_id: 11,
                                      name: 'test',
                                      id: 0,
                                    },
                                  ],
                                }),
                              (() => {
                                const M0 = EmojiReactionEventSchema
                                const M1 = Schema.StructWithRest(
                                  Schema.Struct({
                                    id: Schema.optionalKey(EventIdSchemaSchema),
                                    type: Schema.optionalKey(
                                      (() => {
                                        const M0 = EventTypeSchemaSchema
                                        const M1 = Schema.Literal('reaction')
                                        const isAll = (
                                          input: unknown,
                                        ): input is typeof M0.Type & typeof M1.Type =>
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
                                                    (value) =>
                                                      typeof value === 'object' &&
                                                      value !== null &&
                                                      !Array.isArray(value),
                                                  )
                                                    ? Object.assign({}, ...values)
                                                    : values[0]
                                                  return isAll(merged)
                                                    ? Effect.succeed(merged)
                                                    : Effect.fail(
                                                        new SchemaIssue.InvalidValue(
                                                          undefined,
                                                          merged,
                                                        ),
                                                      )
                                                }),
                                              ),
                                            ),
                                            encode: SchemaGetter.passthrough({ strict: false }),
                                          }),
                                        )
                                      })(),
                                    ),
                                    op: Schema.optionalKey(Schema.Literal('add')),
                                    message_id: Schema.optionalKey(
                                      Schema.Number.check(Schema.isInt()).annotate({
                                        description:
                                          'The ID of the message to which a reaction was\nadded.\n',
                                      }),
                                    ),
                                    emoji_code: Schema.optionalKey(Schema.Unknown),
                                    emoji_name: Schema.optionalKey(Schema.Unknown),
                                    reaction_type: Schema.optionalKey(Schema.Unknown),
                                    user_id: Schema.optionalKey(Schema.Unknown),
                                  }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                )
                                  .check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        [
                                          'id',
                                          'type',
                                          'op',
                                          'message_id',
                                          'emoji_code',
                                          'emoji_name',
                                          'reaction_type',
                                          'user_id',
                                        ].includes(key),
                                      ),
                                    ),
                                  )
                                  .annotate({
                                    jsonSchemaExamples: [
                                      {
                                        type: 'reaction',
                                        op: 'add',
                                        user_id: 10,
                                        message_id: 32,
                                        emoji_name: 'tada',
                                        emoji_code: '1f389',
                                        reaction_type: 'unicode_emoji',
                                        id: 0,
                                      },
                                    ],
                                  })
                                const isAll = (
                                  input: unknown,
                                ): input is typeof M0.Type & typeof M1.Type =>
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
                                            (value) =>
                                              typeof value === 'object' &&
                                              value !== null &&
                                              !Array.isArray(value),
                                          )
                                            ? Object.assign({}, ...values)
                                            : values[0]
                                          return isAll(merged)
                                            ? Effect.succeed(merged)
                                            : Effect.fail(
                                                new SchemaIssue.InvalidValue(undefined, merged),
                                              )
                                        }),
                                      ),
                                    ),
                                    encode: SchemaGetter.passthrough({ strict: false }),
                                  }),
                                )
                              })().annotate({
                                description:
                                  'Event sent when a reaction is added to a message.\nSent to all users who were recipients of the message.\n',
                              }),
                              (() => {
                                const M0 = EmojiReactionEventSchema
                                const M1 = Schema.StructWithRest(
                                  Schema.Struct({
                                    id: Schema.optionalKey(EventIdSchemaSchema),
                                    type: Schema.optionalKey(
                                      (() => {
                                        const M0 = EventTypeSchemaSchema
                                        const M1 = Schema.Literal('reaction')
                                        const isAll = (
                                          input: unknown,
                                        ): input is typeof M0.Type & typeof M1.Type =>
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
                                                    (value) =>
                                                      typeof value === 'object' &&
                                                      value !== null &&
                                                      !Array.isArray(value),
                                                  )
                                                    ? Object.assign({}, ...values)
                                                    : values[0]
                                                  return isAll(merged)
                                                    ? Effect.succeed(merged)
                                                    : Effect.fail(
                                                        new SchemaIssue.InvalidValue(
                                                          undefined,
                                                          merged,
                                                        ),
                                                      )
                                                }),
                                              ),
                                            ),
                                            encode: SchemaGetter.passthrough({ strict: false }),
                                          }),
                                        )
                                      })(),
                                    ),
                                    op: Schema.optionalKey(Schema.Literal('remove')),
                                    message_id: Schema.optionalKey(
                                      Schema.Number.check(Schema.isInt()).annotate({
                                        description:
                                          'The ID of the message from which the reaction was\nremoved.\n',
                                      }),
                                    ),
                                    emoji_code: Schema.optionalKey(Schema.Unknown),
                                    emoji_name: Schema.optionalKey(Schema.Unknown),
                                    reaction_type: Schema.optionalKey(Schema.Unknown),
                                    user_id: Schema.optionalKey(Schema.Unknown),
                                  }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                )
                                  .check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        [
                                          'id',
                                          'type',
                                          'op',
                                          'message_id',
                                          'emoji_code',
                                          'emoji_name',
                                          'reaction_type',
                                          'user_id',
                                        ].includes(key),
                                      ),
                                    ),
                                  )
                                  .annotate({
                                    jsonSchemaExamples: [
                                      {
                                        type: 'reaction',
                                        op: 'remove',
                                        user_id: 10,
                                        message_id: 52,
                                        emoji_name: 'tada',
                                        emoji_code: '1f389',
                                        reaction_type: 'unicode_emoji',
                                        id: 0,
                                      },
                                    ],
                                  })
                                const isAll = (
                                  input: unknown,
                                ): input is typeof M0.Type & typeof M1.Type =>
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
                                            (value) =>
                                              typeof value === 'object' &&
                                              value !== null &&
                                              !Array.isArray(value),
                                          )
                                            ? Object.assign({}, ...values)
                                            : values[0]
                                          return isAll(merged)
                                            ? Effect.succeed(merged)
                                            : Effect.fail(
                                                new SchemaIssue.InvalidValue(undefined, merged),
                                              )
                                        }),
                                      ),
                                    ),
                                    encode: SchemaGetter.passthrough({ strict: false }),
                                  }),
                                )
                              })().annotate({
                                description:
                                  'Event sent when a reaction is removed from a message.\nSent to all users who were recipients of the message.\n',
                              }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('attachment')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('add')),
                                  attachment: Schema.optionalKey(AttachmentSchema),
                                  upload_space_used: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description:
                                        'The total size of all files uploaded by in the organization,\nin bytes.\n',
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
                                        'type',
                                        'op',
                                        'attachment',
                                        'upload_space_used',
                                      ].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    "Event sent to a user's clients when the user uploads a new file\nin a Zulip message. Useful to implement live update in UI showing all files\nthe current user has uploaded.\n",
                                  jsonSchemaExamples: [
                                    {
                                      type: 'attachment',
                                      op: 'add',
                                      attachment: {
                                        id: 1,
                                        name: 'zulip.txt',
                                        path_id: '2/ce/2Xpnnwgh8JWKxBXtTfD6BHKV/zulip.txt',
                                        size: 6,
                                        create_time: 1594825414,
                                        message_ids: [],
                                      },
                                      upload_space_used: 6,
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('attachment')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('update')),
                                  attachment: Schema.optionalKey(AttachmentSchema),
                                  upload_space_used: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description:
                                        'The total size of all files uploaded by in the organization,\nin bytes.\n',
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
                                        'type',
                                        'op',
                                        'attachment',
                                        'upload_space_used',
                                      ].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    "Event sent to a user's clients when details of a file that user\nuploaded are changed. Most updates will be changes in the list of\nmessages that reference the uploaded file.\n",
                                  jsonSchemaExamples: [
                                    {
                                      type: 'attachment',
                                      op: 'update',
                                      attachment: {
                                        id: 1,
                                        name: 'zulip.txt',
                                        path_id: '2/ce/2Xpnnwgh8JWKxBXtTfD6BHKV/zulip.txt',
                                        size: 6,
                                        create_time: 1594825414,
                                        message_ids: [],
                                      },
                                      upload_space_used: 6,
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('attachment')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('remove')),
                                  attachment: Schema.optionalKey(
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        id: Schema.optionalKey(
                                          Schema.Number.check(Schema.isInt()).annotate({
                                            description: 'The ID of the deleted attachment.\n',
                                          }),
                                        ),
                                      }),
                                      [Schema.Record(Schema.String, Schema.Unknown)],
                                    )
                                      .check(
                                        Schema.makeFilter((input) =>
                                          Object.keys(input).every((key) => ['id'].includes(key)),
                                        ),
                                      )
                                      .annotate({
                                        description:
                                          'Dictionary containing the ID of the deleted attachment.\n',
                                      }),
                                  ),
                                  upload_space_used: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description:
                                        'The total size of all files uploaded by in the organization,\nin bytes.\n',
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
                                        'type',
                                        'op',
                                        'attachment',
                                        'upload_space_used',
                                      ].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    "Event sent to a user's clients when the user deletes a file\nthey had uploaded. Useful primarily for UI showing all the files\nthe current user has uploaded.\n",
                                  jsonSchemaExamples: [
                                    {
                                      type: 'attachment',
                                      op: 'remove',
                                      attachment: { id: 1 },
                                      upload_space_used: 0,
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('device')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('add')),
                                  device_id: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'The ID of the new registered device.\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'device_id'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    "Event sent to a user's clients when they [register a device](/api/register-client-device).\n\nHelps clients to live-update the `devices` dictionary\nreturned in [`POST /register`](/api/register-queue) response.\n\n**Changes**: New in Zulip 12.0 (feature level 468).\n",
                                  jsonSchemaExamples: [
                                    { id: 1, type: 'device', op: 'add', device_id: 1144 },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('device')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('remove')),
                                  device_id: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'The ID of the device which deregistered.\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'device_id'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    "Event sent to a user's clients when they deregister a device.\n\nHelps clients to live-update the `devices` dictionary\nreturned in [`POST /register`](/api/register-queue) response.\n\n**Changes**: New in Zulip 12.0 (feature level 468).\n",
                                  jsonSchemaExamples: [
                                    { id: 1, type: 'device', op: 'remove', device_id: 1144 },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('device')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('update')),
                                  device_id: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description:
                                        'The ID of the registered device whose metadata changed.\n',
                                    }),
                                  ),
                                  push_key_id: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description:
                                        'ID to reference the encryption key used to encrypt\npush notifications sent to the device.\n',
                                    }),
                                  ),
                                  push_token_id: Schema.optionalKey(
                                    Schema.NullOr(Schema.String).annotate({
                                      description:
                                        'ID to reference the token provided by FCM/APNs to the device,\nwhich is registered to the push bouncer service.\n\nA `null` value means the referenced token expired.\n',
                                    }),
                                  ),
                                  pending_push_token_id: Schema.optionalKey(
                                    Schema.NullOr(Schema.String).annotate({
                                      description:
                                        'ID to reference the token provided by FCM/APNs to the device,\nwhose registration is in progress to the push bouncer service.\n\nA `null` value means the pending registration succeeded.\n',
                                    }),
                                  ),
                                  push_token_last_updated_timestamp: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description:
                                        'The UNIX timestamp for the last time when `pending_push_token_id`\nwas set to a new non-null value, in UTC seconds.\n',
                                    }),
                                  ),
                                  push_registration_error_code: Schema.optionalKey(
                                    Schema.NullOr(Schema.String).annotate({
                                      description:
                                        'If the push registration failed, a [Zulip API error code](/api/rest-error-handling)\nindicating the type of failure that occurred.\n\nThe following error codes have recommended client behavior:\n\n- `"INVALID_BOUNCER_PUBLIC_KEY"` - Inform the user to update app.\n- `"REQUEST_EXPIRED` - Retry with a fresh payload.\n',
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
                                        'type',
                                        'op',
                                        'device_id',
                                        'push_key_id',
                                        'push_token_id',
                                        'pending_push_token_id',
                                        'push_token_last_updated_timestamp',
                                        'push_registration_error_code',
                                      ].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    "Event sent to a user's clients when the metadata in the\n`devices` dictionary for the user changes.\n\nHelps clients to live-update the `devices` dictionary\nreturned in [`POST /register`](/api/register-queue) response.\n\nBesides `id`, `type`, `op`, and `device_id`, all other fields\nare optional. Only fields whose values needs to be updated are\nincluded in the event.\n\n**Changes**: New in Zulip 12.0 (feature level 468).\n",
                                  jsonSchemaExamples: [
                                    {
                                      id: 2,
                                      type: 'device',
                                      op: 'update',
                                      device_id: 12,
                                      push_key_id: 57,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('submessage')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  msg_type: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description: 'The type of the message.\n',
                                    }),
                                  ),
                                  content: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description: 'The new content of the submessage.\n',
                                    }),
                                  ),
                                  message_id: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description:
                                        'The ID of the message to which the submessage has been added.\n',
                                    }),
                                  ),
                                  sender_id: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'The ID of the user who sent the message.\n',
                                    }),
                                  ),
                                  submessage_id: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'The ID of the submessage.\n',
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
                                        'type',
                                        'msg_type',
                                        'content',
                                        'message_id',
                                        'sender_id',
                                        'submessage_id',
                                      ].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event sent when a submessage is added to a message.\n\nSubmessages are an **experimental** API used for widgets such as the\n`/poll` widget in Zulip.\n',
                                  jsonSchemaExamples: [
                                    {
                                      type: 'submessage',
                                      msg_type: 'widget',
                                      message_id: 970461,
                                      submessage_id: 4737,
                                      sender_id: 58,
                                      content: '{"type":"vote","key":"58,1","vote":1}',
                                      id: 28,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('user_status')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  away: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description:
                                        'Whether the user has marked themself "away" with this status.\n\n**Changes**: Deprecated in Zulip 6.0 (feature level 148);\nstarting with that feature level, `away` is a legacy way to\naccess the user\'s `presence_enabled` setting, with\n`away = !presence_enabled`. To be removed in a future release.\n',
                                      jsonSchemaDeprecated: true,
                                    }),
                                  ),
                                  status_text: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'The text content of the status message.\n\nThis will be `""` for users who set a status without selecting\nor writing a message.\n',
                                    }),
                                  ),
                                  emoji_name: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'The [emoji name](/api/update-status#parameter-emoji_name) for\nthe emoji the user selected for their new status.\n\nThis will be `""` for users who set a status without selecting\nan emoji.\n\n**Changes**: New in Zulip 5.0 (feature level 86).\n',
                                    }),
                                  ),
                                  emoji_code: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'The [emoji code](/api/update-status#parameter-emoji_code) for\nthe emoji the user selected for their new status.\n\nThis will be `""` for users who set a status without selecting\nan emoji.\n\n**Changes**: New in Zulip 5.0 (feature level 86).\n',
                                    }),
                                  ),
                                  reaction_type: Schema.optionalKey(
                                    Schema.Literals([
                                      'unicode_emoji',
                                      'realm_emoji',
                                      'zulip_extra_emoji',
                                    ]).annotate({
                                      description:
                                        'The [emoji type](/api/update-status#parameter-reaction_type) for\nthe emoji the user selected for their new status.\n\nThis will be `""` for users who set a status without selecting\nan emoji.\n\n**Changes**: New in Zulip 5.0 (feature level 86).\n',
                                    }),
                                  ),
                                  user_id: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'The ID of the user whose status changed.\n',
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
                                        'type',
                                        'away',
                                        'status_text',
                                        'emoji_name',
                                        'emoji_code',
                                        'reaction_type',
                                        'user_id',
                                      ].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event sent to all users who can access the modified\nuser when the status of a user changes.\n\n**Changes**: Prior to Zulip 8.0 (feature level 228),\nthis event was sent to all users in the organization.\n',
                                  jsonSchemaExamples: [
                                    {
                                      type: 'user_status',
                                      user_id: 10,
                                      away: true,
                                      status_text: 'out to lunch',
                                      emoji_name: 'car',
                                      emoji_code: '1f697',
                                      reaction_type: 'unicode_emoji',
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('custom_profile_fields')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  fields: Schema.optionalKey(
                                    Schema.Array(CustomProfileFieldSchema).annotate({
                                      description:
                                        'An array of dictionaries where each dictionary contains\ndetails of a single new custom profile field for the Zulip\norganization.\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'fields'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event sent to all users in a Zulip organization when new custom\nprofile field types are configured for that Zulip organization.\n',
                                  jsonSchemaExamples: [
                                    {
                                      type: 'custom_profile_fields',
                                      fields: [
                                        {
                                          id: 1,
                                          name: 'Phone number',
                                          type: 1,
                                          hint: '',
                                          field_data: '',
                                          order: 1,
                                          required: true,
                                          editable_by_user: true,
                                        },
                                        {
                                          id: 2,
                                          name: 'Biography',
                                          type: 2,
                                          hint: 'What are you known for?',
                                          field_data: '',
                                          order: 2,
                                          required: true,
                                          editable_by_user: true,
                                        },
                                        {
                                          id: 3,
                                          name: 'Favorite food',
                                          type: 1,
                                          hint: "Or drink, if you'd prefer",
                                          field_data: '',
                                          order: 3,
                                          required: false,
                                          editable_by_user: true,
                                        },
                                        {
                                          id: 4,
                                          name: 'Favorite editor',
                                          type: 3,
                                          hint: '',
                                          field_data:
                                            '{"0":{"text":"Vim","order":"1"},"1":{"text":"Emacs","order":"2"}}',
                                          order: 4,
                                          display_in_profile_summary: true,
                                          required: true,
                                          editable_by_user: true,
                                        },
                                        {
                                          id: 5,
                                          name: 'Birthday',
                                          type: 4,
                                          hint: '',
                                          field_data: '',
                                          order: 5,
                                          required: false,
                                          editable_by_user: false,
                                        },
                                        {
                                          id: 6,
                                          name: 'Favorite website',
                                          type: 5,
                                          hint: "Or your personal blog's URL",
                                          field_data: '',
                                          order: 6,
                                          display_in_profile_summary: true,
                                          required: false,
                                          editable_by_user: true,
                                        },
                                        {
                                          id: 7,
                                          name: 'Mentor',
                                          type: 6,
                                          hint: '',
                                          field_data: '',
                                          order: 7,
                                          required: true,
                                          editable_by_user: false,
                                        },
                                        {
                                          id: 8,
                                          name: 'GitHub',
                                          type: 7,
                                          hint: 'Enter your GitHub username',
                                          field_data: '{"subtype":"github"}',
                                          order: 8,
                                          required: true,
                                          editable_by_user: true,
                                          use_for_user_matching: true,
                                        },
                                      ],
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('default_stream_groups')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  default_stream_groups: Schema.optionalKey(
                                    Schema.Array(DefaultChannelGroupSchema).annotate({
                                      description:
                                        'An array of dictionaries where each dictionary\ncontains details about a single default channel group.\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'default_stream_groups'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    "Event sent to all users in a Zulip organization when an organization\nadministrator changes the organization's configured default channel groups.\n\nDefault channel groups are an **experimental** feature that is not yet\nstabilized.\n",
                                  jsonSchemaExamples: [
                                    {
                                      type: 'default_stream_groups',
                                      default_stream_groups: [
                                        {
                                          name: 'group1',
                                          id: 2,
                                          description: 'New description',
                                          streams: [3, 1, 5],
                                        },
                                      ],
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('default_streams')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  default_streams: Schema.optionalKey(
                                    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                                      description:
                                        'An array of IDs of all the [default channels](/help/set-default-streams-for-new-users)\nin the organization.\n\n**Changes**: Before Zulip 10.0 (feature level 330),\nwe sent array of dictionaries where each dictionary\ncontained details about a single default stream for\nthe Zulip organization.\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'default_streams'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event sent to all users in a Zulip organization when the\ndefault channels in the organization are changed by an\norganization administrator.\n',
                                  jsonSchemaExamples: [
                                    { type: 'default_streams', default_streams: [2, 3], id: 0 },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('delete_message')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  message_ids: Schema.optionalKey(
                                    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                                      description:
                                        'Only present for clients that support the `bulk_message_deletion`\n[client capability][client-capabilities].\n\nA sorted list containing the IDs of the newly deleted messages.\n\n**Changes**: Before Zulip 11.0 (feature level 393), this list was\nnot guaranteed to be sorted.\n\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n',
                                    }),
                                  ),
                                  message_id: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description:
                                        'Only present for clients that do not support the `bulk_message_deletion`\n[client capability][client-capabilities].\n\nThe ID of the newly deleted message.\n\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n',
                                    }),
                                  ),
                                  message_type: Schema.optionalKey(
                                    Schema.Literals(['private', 'stream']).annotate({
                                      description:
                                        'The type of message. Either `"stream"` or `"private"`.\n',
                                    }),
                                  ),
                                  stream_id: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description:
                                        'Only present if `message_type` is `"stream"`.\n\nThe ID of the channel to which the message was sent.\n',
                                    }),
                                  ),
                                  topic: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        "Only present if `message_type` is `\"stream\"`.\n\nThe topic to which the message was sent.\n\nFor clients that don't support the `empty_topic_name` [client capability][client-capabilities],\nif the actual topic name was empty string, this field's value will instead\nbe the value of `realm_empty_topic_display_name` found in the\n[`POST /register`](/api/register-queue) response.\n\n**Changes**: Before 10.0 (feature level 334), `empty_topic_name`\nclient capability didn't exist and empty string as the topic name for\nchannel messages wasn't allowed.\n\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n",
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
                                        'type',
                                        'message_ids',
                                        'message_id',
                                        'message_type',
                                        'stream_id',
                                        'topic',
                                      ].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    "Event sent when a message has been deleted.\n\nSent to all users who currently are subscribed to the messages'\nrecipient. May also be sent to additional users who had access to\nthe deleted message, including, in particular, an administrator user\ndeleting messages in a channel that they are not subscribed to, but\nhave content access to. Clients can thus reliably remove the\nmessages from whatever view the administrator was using to delete\nthem.\n\nClients will receive an event of this type for message deletions\nthat the client itself initiated if and only if the user previously\nhad access to the deleted messages. (Some moderation actions, such\nas deleting all messages sent by a user, allow deleting DMs or\nprivate channel messages that the acting user cannot themselves\naccess. The user will not receive deletion events for such\ninaccessible messages).\n\nThis event is also sent when the user loses access to a message,\nsuch as when it is [moved to a channel][message-move-channel] that\nthe user does not [have permission to access][channel-access].\n\n**Changes**: Before Zulip 12.0 (feature level 457), an\nadministrator who initiated the deletion of messages that they did\nnot have permission to access could theoretically receive this event\nfor inaccessible messages. However, no Zulip feature actually\ngenerated events of that type.\n\nPrior to Zulip 12.0 (feature level 452) messages deleted via a\nmessage retention policy incorrectly failed to generate\n`delete_message` events.\n\nBefore Zulip 9.0 (feature level 274), this event was only sent to\nsubscribers of the message's recipient.\n\nBefore Zulip 5.0 (feature level 77), events\nfor direct messages contained additional `sender_id` and\n`recipient_id` fields.\n\n[message-move-channel]: /help/move-content-to-another-channel\n[channel-access]: /help/channel-permissions\n",
                                  jsonSchemaExamples: [
                                    {
                                      type: 'delete_message',
                                      message_type: 'private',
                                      message_id: 37,
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('muted_topics')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  muted_topics: Schema.optionalKey(
                                    Schema.Array(
                                      Schema.Array(
                                        Schema.Union([
                                          Schema.String,
                                          Schema.Number.check(Schema.isInt()),
                                        ]),
                                      ),
                                    ).annotate({
                                      description:
                                        'Array of tuples, where each tuple describes a muted topic.\nThe first element of the tuple is the channel name in which the topic\nhas to be muted, the second element is the topic name to be muted\nand the third element is an integer UNIX timestamp representing\nwhen the topic was muted.\n\n**Changes**: Deprecated in Zulip 6.0 (feature level\n134). Starting with this version, clients that explicitly\nrequested the replacement `user_topic` event type when\nregistering their event queue will not receive this legacy\nevent type.\n\nBefore Zulip 3.0 (feature level 1), the `muted_topics`\narray objects were 2-item tuples and did not include the timestamp\ninformation for when the topic was muted.\n',
                                      jsonSchemaDeprecated: true,
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'muted_topics'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    "Event sent to a user's clients when that user's set of\nconfigured muted topics have changed.\n",
                                  jsonSchemaExamples: [
                                    {
                                      type: 'muted_topics',
                                      muted_topics: [['Denmark', 'topic', 1594825442]],
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('user_topic')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  stream_id: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description:
                                        'The ID of the channel to which the topic belongs.\n',
                                    }),
                                  ),
                                  topic_name: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        "The name of the topic.\n\nFor clients that don't support the `empty_topic_name` [client capability][client-capabilities],\nif the actual topic name is empty string, this field's value will instead\nbe the value of `realm_empty_topic_display_name` found in the\n[`POST /register`](/api/register-queue) response.\n\n**Changes**: Before 10.0 (feature level 334), `empty_topic_name`\nclient capability didn't exist and empty string as the topic name for\nchannel messages wasn't allowed.\n\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n",
                                    }),
                                  ),
                                  last_updated: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description:
                                        'An integer UNIX timestamp representing when the user-topic\nrelationship was last changed.\n',
                                    }),
                                  ),
                                  visibility_policy: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description:
                                        "An integer indicating the user's visibility\npreferences for the topic, such as whether the topic\nis muted.\n\n- 0 = None. Used to indicate that the user no\n  longer has a special visibility policy for this topic.\n- 1 = Muted. Used to record [muted topics](/help/mute-a-topic).\n- 2 = Unmuted. Used to record unmuted topics.\n- 3 = Followed. Used to record [followed topics](/help/follow-a-topic).\n\n**Changes**: In Zulip 7.0 (feature level 219), added followed as\na visibility policy option.\n\nIn Zulip 7.0 (feature level 170), added unmuted as a visibility\npolicy option.\n",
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
                                        'type',
                                        'stream_id',
                                        'topic_name',
                                        'last_updated',
                                        'visibility_policy',
                                      ].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    "Event sent to a user's clients when the user mutes/unmutes\na topic, or otherwise modifies their personal per-topic\nconfiguration.\n\n**Changes**: New in Zulip 6.0 (feature level 134). Previously,\nclients were notified about changes in muted topic\nconfiguration via the `muted_topics` event type.\n",
                                  jsonSchemaExamples: [
                                    {
                                      id: 1,
                                      type: 'user_topic',
                                      stream_id: 1,
                                      topic_name: 'topic',
                                      last_updated: 1594825442,
                                      visibility_policy: 1,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('muted_users')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  muted_users: Schema.optionalKey(
                                    Schema.Array(
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          id: Schema.optionalKey(
                                            Schema.Number.check(Schema.isInt()).annotate({
                                              description: 'The ID of the muted user.\n',
                                            }),
                                          ),
                                          timestamp: Schema.optionalKey(
                                            Schema.Number.check(Schema.isInt()).annotate({
                                              description:
                                                'An integer UNIX timestamp representing when the user was muted.\n',
                                            }),
                                          ),
                                        }),
                                        [Schema.Record(Schema.String, Schema.Unknown)],
                                      )
                                        .check(
                                          Schema.makeFilter((input) =>
                                            Object.keys(input).every((key) =>
                                              ['id', 'timestamp'].includes(key),
                                            ),
                                          ),
                                        )
                                        .annotate({
                                          description:
                                            'Object containing the user ID and timestamp of a muted user.\n',
                                        }),
                                    ).annotate({
                                      description:
                                        'A list of dictionaries where each dictionary describes\na muted user.\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'muted_users'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    "Event sent to a user's clients when that user's set of\nconfigured [muted users](/api/mute-user) have changed.\n\n**Changes**: New in Zulip 4.0 (feature level 48).\n",
                                  jsonSchemaExamples: [
                                    {
                                      type: 'muted_users',
                                      muted_users: [
                                        { id: 1, timestamp: 1594825442 },
                                        { id: 22, timestamp: 1654865392 },
                                      ],
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('heartbeat')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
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
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) => ['id', 'type'].includes(key)),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Heartbeat events are sent by the server to avoid\nlongpolling connections being affected by networks that\nkill idle HTTP connections.\n\nClients do not need to do anything to process these\nevents, beyond the common `last_event_id` accounting.\n',
                                  jsonSchemaExamples: [{ type: 'heartbeat', id: 0 }],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('onboarding_steps')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  onboarding_steps: Schema.optionalKey(
                                    Schema.Array(OnboardingStepSchema).annotate({
                                      description:
                                        'An array of dictionaries where each dictionary contains details about a\nsingle onboarding step.\n\n**Changes**: Before Zulip 8.0 (feature level 233), this array was named\n`hotspots`. Prior to this feature level, one-time notice onboarding\nsteps were not supported, and the `type` field in these objects did not\nexist as all onboarding steps were implicitly hotspots.\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'onboarding_steps'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event sent when the set of onboarding steps to show for the current user\nhas changed (e.g. because the user dismissed one).\n\nClients that feature a similar tutorial experience to the Zulip web app\nmay want to handle these events.\n\n**Changes**: Before Zulip 8.0 (feature level 233), this event was named\n`hotspots`. Prior to this feature level, one-time notice onboarding\nsteps were not supported.\n',
                                  jsonSchemaExamples: [
                                    {
                                      type: 'onboarding_steps',
                                      onboarding_steps: [
                                        {
                                          type: 'one_time_notice',
                                          name: 'visibility_policy_banner',
                                        },
                                      ],
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: EventIdSchemaSchema,
                                  type: (() => {
                                    const M0 = EventTypeSchemaSchema
                                    const M1 = Schema.Literal('update_message')
                                    const isAll = (
                                      input: unknown,
                                    ): input is typeof M0.Type & typeof M1.Type =>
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
                                                (value) =>
                                                  typeof value === 'object' &&
                                                  value !== null &&
                                                  !Array.isArray(value),
                                              )
                                                ? Object.assign({}, ...values)
                                                : values[0]
                                              return isAll(merged)
                                                ? Effect.succeed(merged)
                                                : Effect.fail(
                                                    new SchemaIssue.InvalidValue(undefined, merged),
                                                  )
                                            }),
                                          ),
                                        ),
                                        encode: SchemaGetter.passthrough({ strict: false }),
                                      }),
                                    )
                                  })(),
                                  user_id: Schema.NullOr(
                                    Schema.Number.check(Schema.isInt()),
                                  ).annotate({
                                    description:
                                      'The ID of the user who sent the message.\n\nWill be `null` when event is for a rendering update of the original\nmessage, such as for an [inline URL preview][inline-url-previews].\n\n**Changes**: Prior to Zulip 5.0 (feature level 114), this field was\nomitted for [inline URL preview][inline-url-previews] updates.\n',
                                  }),
                                  rendering_only: Schema.Boolean.annotate({
                                    description:
                                      'Whether the event only updates the rendered content of the message.\n\nThis field should be used by clients to determine if the event\nonly provides a rendering update to the message content,\nsuch as for an [inline URL preview][inline-url-previews].\nWhen `true`, the event does not reflect a user-generated edit\nand does not modify the message history.\n\n**Changes**: New in Zulip 5.0 (feature level 114). Clients can\ncorrectly identify these rendering update events prior to this\nfeature level by checking whether the `user_id` field was omitted.\n',
                                  }),
                                  message_id: Schema.Number.check(Schema.isInt()).annotate({
                                    description:
                                      "The ID of the message which was edited or updated.\n\nThis field should be used to apply content edits to the client's\ncached message history, or to apply rendered content updates.\n\nIf the channel or topic was changed, the set of moved messages is\nencoded in the separate `message_ids` field, which is guaranteed\nto include `message_id`.\n",
                                  }),
                                  message_ids: Schema.Array(
                                    Schema.Number.check(Schema.isInt()),
                                  ).annotate({
                                    description:
                                      'A sorted list of IDs of messages to which any channel or topic\nchanges encoded in this event should be applied.\n\nThis list always includes `message_id`, even when there are no\nchannel or topic changes to apply.\n\nThese messages are guaranteed to have all been previously sent\nto channel `stream_id` with topic `orig_subject`, and have been\nmoved to `new_stream_id` with topic `subject` (if those fields\nare present in the event).\n\nClients processing these events should update all cached message\nhistory associated with the moved messages (including adjusting\n`unread_msgs` data structures, where the client may not have the\nmessage itself in its history) to reflect the new channel and\ntopic.\n\nContent changes should be applied only to the single message\nindicated by `message_id`.\n\n**Changes**: Before Zulip 11.0 (feature level 393), this list\nwas not guaranteed to be sorted.\n',
                                  }),
                                  flags: Schema.Array(Schema.String).annotate({
                                    description:
                                      "The user's personal [message flags][message-flags] for the\nmessage with ID `message_id` following the edit.\n\nA client application should compare these to the original flags\nto identify cases where a mention or alert word was added by the\nedit.\n\n**Changes**: In Zulip 8.0 (feature level 224), the `wildcard_mentioned`\nflag was deprecated in favor of the `stream_wildcard_mentioned` and\n`topic_wildcard_mentioned` flags. The `wildcard_mentioned` flag exists\nfor backwards compatibility with older clients and equals\n`stream_wildcard_mentioned || topic_wildcard_mentioned`. Clients\nsupporting older server versions should treat this field as a previous\nname for the `stream_wildcard_mentioned` flag as topic wildcard mentions\nwere not available prior to this feature level.\n\n[message-flags]: /api/update-message-flags#available-flags\n",
                                  }),
                                  edit_timestamp: Schema.Number.check(Schema.isInt()).annotate({
                                    description:
                                      'The UNIX timestamp when this message edit operation was processed by\nthe server, in UTC seconds.\n\n**Changes**: Prior to Zulip 5.0 (feature level 114), this field\nwas omitted for [inline URL preview][inline-url-previews] updates.\n',
                                  }),
                                  stream_name: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'Only present if the message was edited and originally sent to a channel.\n\nThe name of the channel that the message was sent to. Clients\nare recommended to use the `stream_id` field instead.\n',
                                    }),
                                  ),
                                  stream_id: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description:
                                        'Only present if the message was edited and originally sent to a channel.\n\nThe pre-edit channel for all of the messages with IDs in\n`message_ids`.\n\n**Changes**: As of Zulip 5.0 (feature level 112), this field\nis present for all edits to a channel message. Previously, it\nwas not present when only the content of the channel message was\nedited.\n',
                                    }),
                                  ),
                                  new_stream_id: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description:
                                        'Only present if message(s) were moved to a different channel.\n\nThe post-edit channel for all of the messages with IDs in\n`message_ids`.\n',
                                    }),
                                  ),
                                  propagate_mode: Schema.optionalKey(
                                    Schema.Literals([
                                      'change_one',
                                      'change_later',
                                      'change_all',
                                    ]).annotate({
                                      description:
                                        'Only present if this event moved messages to a different\ntopic and/or channel.\n\nThe choice the editing user made about which messages should be\naffected by a channel/topic edit:\n\n- `"change_one"`: Just change the one indicated in `message_id`.\n- `"change_later"`: Change messages in the same topic that had\n  been sent after this one.\n- `"change_all"`: Change all messages in that topic.\n\nThis parameter should be used to decide whether to change\nnavigation and compose box state in response to the edit. For\nexample, if the user was previously in topic narrow, and the\ntopic was edited with `"change_later"` or `"change_all"`, the Zulip\nweb app will automatically navigate to the new topic narrow.\nSimilarly, a message being composed to the old topic should\nhave its recipient changed to the new topic.\n\nThis navigation makes it much more convenient to move content\nbetween topics without disruption or messages continuing\nto be sent to the pre-edit topic by accident.\n',
                                    }),
                                  ),
                                  orig_subject: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        "Only present if this event moved messages to a different\ntopic and/or channel.\n\nThe pre-edit topic for all of the messages with IDs in\n`message_ids`.\n\nFor clients that don't support the `empty_topic_name` [client capability][client-capabilities],\nif the actual pre-edit topic name is empty string, this field's value will instead\nbe the value of `realm_empty_topic_display_name` found in the\n[`POST /register`](/api/register-queue) response.\n\n**Changes**: Before 10.0 (feature level 334), `empty_topic_name`\nclient capability didn't exist and empty string as the topic name for\nchannel messages wasn't allowed.\n\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n",
                                    }),
                                  ),
                                  subject: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        "Only present if this event moved messages to a different topic;\nthis field will not be present when moving messages to the same\ntopic name in a different channel.\n\nThe post-edit topic for all of the messages with IDs in\n`message_ids`.\n\nFor clients that don't support the `empty_topic_name` [client capability][client-capabilities],\nif the actual post-edit topic name is empty string, this field's value will instead\nbe the value of `realm_empty_topic_display_name` found in the\n[`POST /register`](/api/register-queue) response.\n\n**Changes**: Before 10.0 (feature level 334), `empty_topic_name`\nclient capability didn't exist and empty string as the topic name for\nchannel messages wasn't allowed.\n\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n",
                                    }),
                                  ),
                                  topic_links: Schema.optionalKey(
                                    Schema.Array(
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          text: Schema.optionalKey(
                                            Schema.String.annotate({
                                              description:
                                                'The original link text present in the topic.\n',
                                            }),
                                          ),
                                          url: Schema.optionalKey(
                                            Schema.String.annotate({
                                              description:
                                                'The expanded target url which the link points to.\n',
                                            }),
                                          ),
                                        }),
                                        [Schema.Record(Schema.String, Schema.Unknown)],
                                      ).check(
                                        Schema.makeFilter((input) =>
                                          Object.keys(input).every((key) =>
                                            ['text', 'url'].includes(key),
                                          ),
                                        ),
                                      ),
                                    ).annotate({
                                      description:
                                        "Only present if this event moved messages to a different topic;\nthis field will not be present when moving messages to the same\ntopic name in a different channel.\n\nData on any links to be included in the `topic`\nline (these are generated by\n[custom linkification filter](/help/add-a-custom-linkifier)\nthat match content in the message's topic.), corresponding\nto the post-edit topic.\n\n**Changes**: This field contained a list of urls before\nZulip 4.0 (feature level 46).\n\nNew in Zulip 3.0 (feature level 1). Previously, this field\nwas called `subject_links`; clients are recommended to\nrename `subject_links` to `topic_links` if present for\ncompatibility with older Zulip servers.\n",
                                    }),
                                  ),
                                  orig_content: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'Only present if this event changed the message content.\n\nThe original content of the message with ID `message_id`\nimmediately prior to this edit, in the original [Zulip-flavored Markdown](/help/format-your-message-using-markdown) format.\n',
                                    }),
                                  ),
                                  orig_rendered_content: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        "Only present if this event changed the message content.\n\nThe original content of the message with ID `message_id`\nimmediately prior to this edit, rendered as HTML.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n",
                                    }),
                                  ),
                                  content: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'Only present if this event changed the message content or\nupdated the message content for an\n[inline URL preview][inline-url-previews].\n\nThe new content of the message with ID `message_id`, in the\noriginal [Zulip-flavored Markdown](/help/format-your-message-using-markdown) format.\n',
                                    }),
                                  ),
                                  rendered_content: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        "Only present if this event changed the message content or\nupdated the message content for an\n[inline URL preview][inline-url-previews].\n\nThe new content of the message with ID `message_id`,\nrendered in HTML.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n",
                                    }),
                                  ),
                                  is_me_message: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description:
                                        'Only present if this event changed the message content.\n\nWhether the message with ID `message_id` is now a\n[/me status message][status-messages].\n\n[status-messages]: /help/format-your-message-using-markdown#status-messages\n',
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
                                        'type',
                                        'user_id',
                                        'rendering_only',
                                        'message_id',
                                        'message_ids',
                                        'flags',
                                        'edit_timestamp',
                                        'stream_name',
                                        'stream_id',
                                        'new_stream_id',
                                        'propagate_mode',
                                        'orig_subject',
                                        'subject',
                                        'topic_links',
                                        'orig_content',
                                        'orig_rendered_content',
                                        'content',
                                        'rendered_content',
                                        'is_me_message',
                                      ].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    "Event sent when a message's content, topic and/or\nchannel has been edited or when a message's content\nhas a rendering update, such as for an\n[inline URL preview][inline-url-previews].\nSent to all users who had received the original\nmessage.\n\n[inline-url-previews]: https://zulip.readthedocs.io/en/latest/subsystems/sending-messages.html#inline-url-previews\n\n**Changes**: In Zulip 10.0 (feature level 284), removed the\n`prev_rendered_content_version` field as it is an internal\nserver implementation detail not used by any client.\n",
                                  jsonSchemaExamples: [
                                    {
                                      type: 'update_message',
                                      user_id: 10,
                                      edit_timestamp: 1594825451,
                                      message_id: 58,
                                      stream_name: 'Verona',
                                      orig_content: 'hello',
                                      orig_rendered_content: '<p>hello</p>',
                                      content: 'new content',
                                      rendered_content: '<p>new content</p>',
                                      is_me_message: false,
                                      propagate_mode: 'change_all',
                                      stream_id: 5,
                                      orig_subject: 'test',
                                      subject: 'new_topic',
                                      topic_links: [],
                                      message_ids: [57, 58],
                                      flags: [],
                                      rendering_only: false,
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('typing')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('start')),
                                  message_type: Schema.optionalKey(
                                    Schema.Literals(['direct', 'stream']).annotate({
                                      description:
                                        'Type of message being composed. Must be `"stream"` or `"direct"`.\n\n**Changes**: In Zulip 8.0 (feature level 215), replaced the\nvalue `"private"` with `"direct"`.\n\nNew in Zulip 4.0 (feature level 58). Previously, all typing\nnotifications were implicitly direct messages.\n',
                                    }),
                                  ),
                                  sender: Schema.optionalKey(
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        user_id: Schema.optionalKey(
                                          Schema.Number.check(Schema.isInt()).annotate({
                                            description: "The user's ID.\n",
                                          }),
                                        ),
                                        email: Schema.optionalKey(
                                          Schema.String.annotate({
                                            description:
                                              'The Zulip API email address for the user.\n',
                                          }),
                                        ),
                                      }),
                                      [Schema.Record(Schema.String, Schema.Unknown)],
                                    )
                                      .check(
                                        Schema.makeFilter((input) =>
                                          Object.keys(input).every((key) =>
                                            ['user_id', 'email'].includes(key),
                                          ),
                                        ),
                                      )
                                      .annotate({
                                        description:
                                          'Object describing the user who is typing the message.\n',
                                      }),
                                  ),
                                  recipients: Schema.optionalKey(
                                    Schema.Array(
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          user_id: Schema.optionalKey(
                                            Schema.Number.check(Schema.isInt()).annotate({
                                              description: 'The ID of the user.\n',
                                            }),
                                          ),
                                          email: Schema.optionalKey(
                                            Schema.String.annotate({
                                              description:
                                                'The Zulip API email address for the user.\n',
                                            }),
                                          ),
                                        }),
                                        [Schema.Record(Schema.String, Schema.Unknown)],
                                      )
                                        .check(
                                          Schema.makeFilter((input) =>
                                            Object.keys(input).every((key) =>
                                              ['user_id', 'email'].includes(key),
                                            ),
                                          ),
                                        )
                                        .annotate({
                                          description:
                                            'Object containing the user ID and Zulip API email of a recipient.\n',
                                        }),
                                    ).annotate({
                                      description:
                                        'Only present if `message_type` is `"direct"`.\n\nArray of dictionaries describing the set of users who would be\nrecipients of the message being typed. Each dictionary contains\ndetails about one of the recipients. The sending user is guaranteed\nto appear among the recipients.\n',
                                    }),
                                  ),
                                  stream_id: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description:
                                        'Only present if `message_type` is `"stream"`.\n\nThe unique ID of the channel to which message is being typed.\n\n**Changes**: New in Zulip 4.0 (feature level 58). Previously,\ntyping notifications were only for direct messages.\n',
                                    }),
                                  ),
                                  topic: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        "Only present if `message_type` is `\"stream\"`.\n\nTopic within the channel where the message is being typed.\n\nFor clients that don't support the `empty_topic_name` [client capability][client-capabilities],\nif the actual topic name is empty string, this field's value will instead\nbe the value of `realm_empty_topic_display_name` found in the\n[`POST /register`](/api/register-queue) response.\n\n**Changes**: Before 10.0 (feature level 334), `empty_topic_name`\nclient capability didn't exist and empty string as the topic name for\nchannel messages wasn't allowed.\n\nNew in Zulip 4.0 (feature level 58). Previously, typing notifications\nwere only for direct messages.\n\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n",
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
                                        'type',
                                        'op',
                                        'message_type',
                                        'sender',
                                        'recipients',
                                        'stream_id',
                                        'topic',
                                      ].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event sent when a user starts typing a message.\n\nSent to all clients for users who would receive the\nmessage being typed, with the additional rule that typing\nnotifications for channel messages are only sent to clients\nthat included `stream_typing_notifications` in their\n[client capabilities][client-capabilities] when registering\nthe event queue.\n\nSee [POST /typing](/api/set-typing-status) endpoint for more details.\n\n**Changes**: Typing notifications for channel messages are new in\nZulip 4.0 (feature level 58).\n\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n',
                                  jsonSchemaExamples: [
                                    {
                                      type: 'typing',
                                      op: 'start',
                                      message_type: 'direct',
                                      sender: { user_id: 10, email: 'user10@zulip.testserver' },
                                      recipients: [
                                        { user_id: 8, email: 'user8@zulip.testserver' },
                                        { user_id: 10, email: 'user10@zulip.testserver' },
                                      ],
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('typing')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('stop')),
                                  message_type: Schema.optionalKey(
                                    Schema.Literals(['direct', 'stream']).annotate({
                                      description:
                                        'Type of message being composed. Must be `"stream"` or `"direct"`.\n\n**Changes**: In Zulip 8.0 (feature level 215), replaced the\nvalue `"private"` with `"direct"`.\n\nNew in Zulip 4.0 (feature level 58). Previously all typing\nnotifications were implicitly direct messages.\n',
                                    }),
                                  ),
                                  sender: Schema.optionalKey(
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        user_id: Schema.optionalKey(
                                          Schema.Number.check(Schema.isInt()).annotate({
                                            description: "The user's ID.\n",
                                          }),
                                        ),
                                        email: Schema.optionalKey(
                                          Schema.String.annotate({
                                            description:
                                              'The Zulip API email address for the user.\n',
                                          }),
                                        ),
                                      }),
                                      [Schema.Record(Schema.String, Schema.Unknown)],
                                    )
                                      .check(
                                        Schema.makeFilter((input) =>
                                          Object.keys(input).every((key) =>
                                            ['user_id', 'email'].includes(key),
                                          ),
                                        ),
                                      )
                                      .annotate({
                                        description:
                                          'Object describing the user who was previously typing the message.\n',
                                      }),
                                  ),
                                  recipients: Schema.optionalKey(
                                    Schema.Array(
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          user_id: Schema.optionalKey(
                                            Schema.Number.check(Schema.isInt()).annotate({
                                              description: 'The ID of the user.\n',
                                            }),
                                          ),
                                          email: Schema.optionalKey(
                                            Schema.String.annotate({
                                              description:
                                                'The Zulip API email address for the user.\n',
                                            }),
                                          ),
                                        }),
                                        [Schema.Record(Schema.String, Schema.Unknown)],
                                      )
                                        .check(
                                          Schema.makeFilter((input) =>
                                            Object.keys(input).every((key) =>
                                              ['user_id', 'email'].includes(key),
                                            ),
                                          ),
                                        )
                                        .annotate({
                                          description:
                                            'Object containing the user ID and email of a recipient.\n',
                                        }),
                                    ).annotate({
                                      description:
                                        'Only present if `message_type` is `"direct"`.\n\nArray of dictionaries describing the set of users who would be\nrecipients of the message that was previously being typed. Each\ndictionary contains details about one of the recipients. The\nsending user is guaranteed to appear among the recipients.\n',
                                    }),
                                  ),
                                  stream_id: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description:
                                        'Only present if `message_type` is `"stream"`.\n\nThe unique ID of the channel to which message is being typed.\n\n**Changes**: New in Zulip 4.0 (feature level 58). Previously,\ntyping notifications were only for direct messages.\n',
                                    }),
                                  ),
                                  topic: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'Only present if `message_type` is `"stream"`.\n\nTopic within the channel where the message is being typed.\n\n**Changes**: New in Zulip 4.0 (feature level 58). Previously,\ntyping notifications were only for direct messages.\n',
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
                                        'type',
                                        'op',
                                        'message_type',
                                        'sender',
                                        'recipients',
                                        'stream_id',
                                        'topic',
                                      ].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event sent when a user stops typing a message.\n\nSent to all clients for users who would receive the message\nthat was previously being typed, with the additional rule\nthat typing notifications for channel messages are only sent to\nclients that included `stream_typing_notifications` in their\n[client capabilities][client-capabilities] when registering\nthe event queue.\n\nSee [POST /typing](/api/set-typing-status) endpoint for more details.\n\n**Changes**: Typing notifications for channel messages are new in\nZulip 4.0 (feature level 58).\n\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n',
                                  jsonSchemaExamples: [
                                    {
                                      type: 'typing',
                                      op: 'stop',
                                      message_type: 'direct',
                                      sender: { user_id: 10, email: 'user10@zulip.testserver' },
                                      recipients: [
                                        { user_id: 8, email: 'user8@zulip.testserver' },
                                        { user_id: 10, email: 'user10@zulip.testserver' },
                                      ],
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('typing_edit_message')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('start')),
                                  sender_id: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description:
                                        'The ID of the user who is typing the edit of the\nmessage.\n\nClients should be careful to display this user as the person who\nis typing, not that of the sender of the message, in case a\ncollaborative editing feature be might be added in the future.\n',
                                    }),
                                  ),
                                  message_id: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description:
                                        'Indicates the message id of the message that is being edited.\n',
                                    }),
                                  ),
                                  recipient: Schema.optionalKey(
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        type: Schema.optionalKey(
                                          Schema.Literals(['direct', 'channel']).annotate({
                                            description:
                                              'Type of message being composed. Must be `"channel"` or `"direct"`.\n',
                                          }),
                                        ),
                                        channel_id: Schema.optionalKey(
                                          Schema.Number.check(Schema.isInt()).annotate({
                                            description:
                                              'Only present if `type` is `"channel"`.\n\nThe unique ID of the channel to which message is being edited.\n',
                                          }),
                                        ),
                                        topic: Schema.optionalKey(
                                          Schema.String.annotate({
                                            description:
                                              'Only present if `type` is `"channel"`.\n\nTopic within the channel where the message is being edited.\n',
                                          }),
                                        ),
                                        user_ids: Schema.optionalKey(
                                          Schema.Array(
                                            Schema.Number.check(Schema.isInt()),
                                          ).annotate({
                                            description:
                                              'Present only if `type` is `direct`.\n\nThe user IDs of every recipient of this direct message.\n',
                                          }),
                                        ),
                                      }),
                                      [Schema.Record(Schema.String, Schema.Unknown)],
                                    )
                                      .check(
                                        Schema.makeFilter((input) =>
                                          Object.keys(input).every((key) =>
                                            ['type', 'channel_id', 'topic', 'user_ids'].includes(
                                              key,
                                            ),
                                          ),
                                        ),
                                      )
                                      .annotate({
                                        description:
                                          'Object containing details about recipients of message edit typing notification.\n',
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
                                        'type',
                                        'op',
                                        'sender_id',
                                        'message_id',
                                        'recipient',
                                      ].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    "Event sent when a user starts editing a message.\nEvent sent when a user starts typing in a textarea to edit the\ncontent of a message. See the [edit message typing notifications\nendpoint](/api/set-typing-status-for-message-edit).\n\nClients requesting `typing_edit_message` event type that have\n`receives_typing_notifications` enabled will receive this event if\nthey would have been notified if the message's content edit were to\nbe saved (E.g., because they were a direct message recipient or\nare a subscribe to the channel).\n\n**Changes**: New in Zulip 10.0 (feature level 351). Previously,\ntyping notifications were not available when editing messages.\n",
                                  jsonSchemaExamples: [
                                    {
                                      type: 'typing_edit_message',
                                      op: 'start',
                                      sender_id: 10,
                                      recipient: { type: 'direct', user_ids: [8, 10] },
                                      message_id: 7,
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('typing_edit_message')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('stop')),
                                  sender_id: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'The ID of the user who sent the message.\n',
                                    }),
                                  ),
                                  message_id: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description:
                                        'Indicates the message id of the message that is being edited.\n',
                                    }),
                                  ),
                                  recipient: Schema.optionalKey(
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        type: Schema.optionalKey(
                                          Schema.Literals(['direct', 'channel']).annotate({
                                            description:
                                              'Type of message being composed. Must be `"channel"` or `"direct"`.\n',
                                          }),
                                        ),
                                        channel_id: Schema.optionalKey(
                                          Schema.Number.check(Schema.isInt()).annotate({
                                            description:
                                              'Only present if `type` is `"channel"`.\n\nThe unique ID of the channel to which message is being edited.\n',
                                          }),
                                        ),
                                        topic: Schema.optionalKey(
                                          Schema.String.annotate({
                                            description:
                                              'Only present if `type` is `"channel"`.\n\nTopic within the channel where the message is being edited.\n',
                                          }),
                                        ),
                                        user_ids: Schema.optionalKey(
                                          Schema.Array(
                                            Schema.Number.check(Schema.isInt()),
                                          ).annotate({
                                            description:
                                              'Present only if `type` is `direct`.\n\nThe user IDs of every recipient of this direct message.\n',
                                          }),
                                        ),
                                      }),
                                      [Schema.Record(Schema.String, Schema.Unknown)],
                                    )
                                      .check(
                                        Schema.makeFilter((input) =>
                                          Object.keys(input).every((key) =>
                                            ['type', 'channel_id', 'topic', 'user_ids'].includes(
                                              key,
                                            ),
                                          ),
                                        ),
                                      )
                                      .annotate({
                                        description:
                                          'Object containing details about recipients of message edit typing notification.\n',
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
                                        'type',
                                        'op',
                                        'sender_id',
                                        'message_id',
                                        'recipient',
                                      ].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    "Event sent when a user stops typing in a textarea to edit the\ncontent of a message. See the [edit message typing notifications\nendpoint](/api/set-typing-status-for-message-edit).\n\nClients requesting `typing_edit_message` event type that have\n`receives_typing_notifications` enabled will receive this event if\nthey would have been notified if the message's content edit were to\nbe saved (E.g., because they were a direct message recipient or\nare a subscribe to the channel).\n\n**Changes**: New in Zulip 10.0 (feature level 351). Previously,\ntyping notifications were not available when editing messages.\n",
                                  jsonSchemaExamples: [
                                    {
                                      type: 'typing_edit_message',
                                      op: 'stop',
                                      sender_id: 10,
                                      message_id: 31,
                                      recipient: { type: 'direct', user_ids: [8, 10] },
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('url_embed_data')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  content: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'The raw Markdown content that was re-rendered.\n',
                                    }),
                                  ),
                                  rendered_content: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'That content re-rendered as HTML, with the fetched URL\nembed data included.\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'content', 'rendered_content'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    "Event sent to a user when the server finishes fetching the\n[URL embed data](/help/image-video-and-website-previews) for\ncontent they asked it to render via\n[`POST /messages/render`](/api/render-message) with\n`populate_url_embed_data`, if that changes the rendered\ncontent.\n\nBecause fetching that data can be slow, the render response\nomits what the server did not already have; this event then\ndelivers the content re-rendered with the fetched data, so the\nclient can live-update what it is displaying. The event is sent\nto all of the user's clients.\n\nClients should apply `rendered_content` only if `content` still\nmatches what they are displaying, since the user may have\nedited it while the data was being fetched.\n\nThe server tracks only the user's most recent render with\n`populate_url_embed_data`, across all of their clients.\nRequesting another, from any client, drops an earlier one\nthat is still queued or still being fetched, as does leaving\nit queued for several minutes. Clients should therefore not\nexpect this event for every render they request.\n\n**Changes**: New in Zulip 13.0 (feature level 513).\n",
                                  jsonSchemaExamples: [
                                    {
                                      type: 'url_embed_data',
                                      content: 'https://example.com/',
                                      rendered_content:
                                        '<p><a href="https://example.com/">https://example.com/</a></p>\\n<div class="message_embed"><a class="message_embed_image" href="https://example.com/" style="background-image: url(&quot;https://example.com/image.png&quot;)"></a><div class="data-container"><div class="message_embed_title"><a href="https://example.com/" title="Example Domain">Example Domain</a></div><div class="message_embed_description">This domain is for use in documentation examples.</div></div></div>',
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('update_message_flags')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('add')),
                                  operation: Schema.optionalKey(
                                    Schema.Literal('add').annotate({
                                      description:
                                        'Old name for the `op` field in this event type.\n\n**Deprecated** in Zulip 4.0 (feature level 32), and\nreplaced by the `op` field.\n',
                                      jsonSchemaDeprecated: true,
                                    }),
                                  ),
                                  flag: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description: 'The [flag][message-flags] that was added.\n',
                                    }),
                                  ),
                                  messages: Schema.optionalKey(
                                    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                                      description:
                                        'Array containing the IDs of all messages to which\nthe flag was added.\n',
                                    }),
                                  ),
                                  all: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description:
                                        'Whether the specified flag was added to all messages.\nThis field is only relevant for the `"read"` flag, and\nwill be `false` for all other flags.\n\nWhen `true` for the `"read"` flag, then the `messages`\narray will be empty.\n',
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
                                        'type',
                                        'op',
                                        'operation',
                                        'flag',
                                        'messages',
                                        'all',
                                      ].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event sent to a user when [message flags][message-flags] are added\nto messages.\n\nThis can reflect a direct user action, or can be the indirect\nconsequence of another action. Whatever the cause, if there\'s a change\nin the set of message flags that the user has for a message, then an\n`update_message_flags` event will be sent with the change. Note\nthat this applies when the user already had access to the message, and\ncontinues to have access to it. When a message newly appears or\ndisappears, a [`message`][message-event] or\n[`delete_message`][message-delete] event is sent instead.\n\nSome examples of actions that trigger an `update_message_flags`\nevent:\n\n- The `"starred"` flag is added when the user chooses to [star a\n  message](/help/star-a-message).\n- The `"read"` flag is added when the user marks messages as read by\n  scrolling through them, or uses [Mark all messages as read][all-read]\n  on a conversation.\n- The `"read"` flag is added when the user [mutes](/help/mute-a-user) a\n  message\'s sender.\n- The `"read"` flag is added after the user unsubscribes from a channel,\n  or messages are moved to a not-subscribed channel, provided the user\n  can still access the messages at all. Note a\n  [`delete_message`][message-delete] event is sent in the case where the\n  user can no longer access the messages.\n\nIn some cases, a change in message flags that\'s caused by another change\nmay happen a short while after the original change, rather than\nsimultaneously. For example, when messages that were unread are moved to\na channel where the user is not subscribed, the resulting change in\nmessage flags (and the corresponding `update_message_flags` event with\nflag `"read"`) may happen later than the message move itself. The delay\nin that example is typically at most a few hundred milliseconds and can\nin rare cases be minutes or longer.\n\n[message-flags]: /api/update-message-flags#available-flags\n[message-event]: /api/get-events#message\n[message-delete]: /api/get-events#delete_message\n[all-read]: /help/marking-messages-as-read#mark-messages-in-multiple-topics-and-channels-as-read\n',
                                  jsonSchemaExamples: [
                                    {
                                      type: 'update_message_flags',
                                      op: 'add',
                                      operation: 'add',
                                      flag: 'starred',
                                      messages: [63],
                                      all: false,
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('update_message_flags')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('remove')),
                                  operation: Schema.optionalKey(
                                    Schema.Literal('remove').annotate({
                                      description:
                                        'Old name for the `op` field in this event type.\n\n**Deprecated** in Zulip 4.0 (feature level 32), and\nreplaced by the `op` field.\n',
                                      jsonSchemaDeprecated: true,
                                    }),
                                  ),
                                  flag: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description: 'The [flag][message-flags] to be removed.\n',
                                    }),
                                  ),
                                  messages: Schema.optionalKey(
                                    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                                      description:
                                        'Array containing the IDs of the messages from which the flag\nwas removed.\n',
                                    }),
                                  ),
                                  all: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description:
                                        'Will be `false` for all specified flags.\n\n**Deprecated** and will be removed in a future release.\n',
                                      jsonSchemaDeprecated: true,
                                    }),
                                  ),
                                  message_details: Schema.optionalKey(
                                    Schema.Record(
                                      Schema.String,
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          type: Schema.Literals(['private', 'stream']).annotate({
                                            description:
                                              'The type of this message. Either `"stream"` or `"private"`.\n',
                                          }),
                                          mentioned: Schema.optionalKey(
                                            Schema.Boolean.annotate({
                                              description:
                                                'A flag which indicates whether the message contains a mention\nof the user.\n\nPresent only if the message mentions the current user.\n',
                                            }),
                                          ),
                                          user_ids: Schema.optionalKey(
                                            Schema.Array(
                                              Schema.Number.check(Schema.isInt()),
                                            ).annotate({
                                              description:
                                                'Present only if `type` is `private`.\n\nThe user IDs of every recipient of this direct message, excluding yourself.\nWill be the empty list for a message you had sent to only yourself.\n',
                                            }),
                                          ),
                                          stream_id: Schema.optionalKey(
                                            Schema.Number.check(Schema.isInt()).annotate({
                                              description:
                                                'Present only if `type` is `"stream"`.\n\nThe ID of the channel where the message was sent.\n',
                                            }),
                                          ),
                                          topic: Schema.optionalKey(
                                            Schema.String.annotate({
                                              description:
                                                "Present only if `type` is `\"stream\"`.\n\nName of the topic where the message was sent.\n\nFor clients that don't support the `empty_topic_name` [client capability][client-capabilities],\nif the actual topic name is empty string, this field's value will instead\nbe the value of `realm_empty_topic_display_name` found in the\n[`POST /register`](/api/register-queue) response.\n\n**Changes**: Before 10.0 (feature level 334), `empty_topic_name`\nclient capability didn't exist and empty string as the topic name for\nchannel messages wasn't allowed.\n\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n",
                                            }),
                                          ),
                                          unmuted_stream_msg: Schema.optionalKey(
                                            Schema.Boolean.annotate({
                                              description:
                                                '**Deprecated** internal implementation detail. Clients should\nignore this field as it will be removed in the future.\n',
                                              jsonSchemaDeprecated: true,
                                            }),
                                          ),
                                        }),
                                        [Schema.Record(Schema.String, Schema.Unknown)],
                                      )
                                        .check(
                                          Schema.makeFilter((input) =>
                                            Object.keys(input).every((key) =>
                                              [
                                                'type',
                                                'mentioned',
                                                'user_ids',
                                                'stream_id',
                                                'topic',
                                                'unmuted_stream_msg',
                                              ].includes(key),
                                            ),
                                          ),
                                        )
                                        .annotate({
                                          description:
                                            '`{message_id}`: Object containing details about the\nmessage with the specified ID.\n',
                                        }),
                                    ).annotate({
                                      description:
                                        'Only present if the specified `flag` is `"read"`.\n\nA set of data structures describing the messages that\nare being marked as unread with additional details to\nallow clients to update the `unread_msgs` data\nstructure for these messages (which may not be\notherwise known to the client).\n\n**Changes**: New in Zulip 5.0 (feature level 121). Previously,\nmarking already read messages as unread was not\nsupported by the Zulip API.\n',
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
                                        'type',
                                        'op',
                                        'operation',
                                        'flag',
                                        'messages',
                                        'all',
                                        'message_details',
                                      ].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event sent to a user when [message flags][message-flags] are\nremoved from messages.\n\nSee the description for the [`update_message_flags` op:\n`add`](/api/get-events#update_message_flags-add) event for\nmore details about these events.\n\n[message-flags]: /api/update-message-flags#available-flags\n',
                                  jsonSchemaExamples: [
                                    {
                                      type: 'update_message_flags',
                                      op: 'remove',
                                      operation: 'remove',
                                      flag: 'starred',
                                      messages: [63],
                                      message_details: {
                                        '63': { type: 'stream', stream_id: 22, topic: 'lunch' },
                                      },
                                      all: false,
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('user_group')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('add')),
                                  group: Schema.optionalKey(UserGroupSchema),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'group'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event sent to users in an organization when a [user group](/help/user-groups) is created.\n',
                                  jsonSchemaExamples: [
                                    {
                                      type: 'user_group',
                                      op: 'add',
                                      group: {
                                        name: 'backend',
                                        members: [12],
                                        creator_id: 9,
                                        date_created: 1717484476,
                                        description: 'Backend team',
                                        id: 2,
                                        is_system_group: false,
                                        can_add_members_group: 16,
                                        can_join_group: 16,
                                        can_leave_group: 15,
                                        can_manage_group: 16,
                                        can_mention_group: 11,
                                        can_remove_members_group: 16,
                                      },
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('user_group')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('update')),
                                  group_id: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description:
                                        'The ID of the user group whose details have changed.\n',
                                    }),
                                  ),
                                  data: Schema.optionalKey(
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        name: Schema.optionalKey(
                                          Schema.String.annotate({
                                            description:
                                              "The new name of the user group. Only present if the group's name changed.\n",
                                          }),
                                        ),
                                        description: Schema.optionalKey(
                                          Schema.String.annotate({
                                            description:
                                              'The new description of the group. Only present if the description\nchanged.\n',
                                          }),
                                        ),
                                        can_add_members_group: Schema.optionalKey(
                                          (() => {
                                            const M0 = GroupSettingValueSchema
                                            const M1 = Schema.Unknown.annotate({
                                              description:
                                                'A [group-setting value][setting-values] defining the set of users who\nhave permission to add members to this group. Only present if this user\ngroup permission setting changed.\n\n**Changes**: New in Zulip 10.0 (feature level 305). Previously, this\npermission was controlled by the `can_manage_group` setting.\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n',
                                            })
                                            const isAll = (
                                              input: unknown,
                                            ): input is typeof M0.Type & typeof M1.Type =>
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
                                                        (value) =>
                                                          typeof value === 'object' &&
                                                          value !== null &&
                                                          !Array.isArray(value),
                                                      )
                                                        ? Object.assign({}, ...values)
                                                        : values[0]
                                                      return isAll(merged)
                                                        ? Effect.succeed(merged)
                                                        : Effect.fail(
                                                            new SchemaIssue.InvalidValue(
                                                              undefined,
                                                              merged,
                                                            ),
                                                          )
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
                                                'A [group-setting value][setting-values] defining the set of users who\nhave permission to join this group. Only present if this user group\npermission setting changed.\n\n**Changes**: New in Zulip 10.0 (feature level 301).\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n',
                                            })
                                            const isAll = (
                                              input: unknown,
                                            ): input is typeof M0.Type & typeof M1.Type =>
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
                                                        (value) =>
                                                          typeof value === 'object' &&
                                                          value !== null &&
                                                          !Array.isArray(value),
                                                      )
                                                        ? Object.assign({}, ...values)
                                                        : values[0]
                                                      return isAll(merged)
                                                        ? Effect.succeed(merged)
                                                        : Effect.fail(
                                                            new SchemaIssue.InvalidValue(
                                                              undefined,
                                                              merged,
                                                            ),
                                                          )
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
                                                'A [group-setting value][setting-values] defining the set of users who\nhave permission to leave this group. Only present if this user group\npermission setting changed.\n\n**Changes**: New in Zulip 10.0 (feature level 308).\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n',
                                            })
                                            const isAll = (
                                              input: unknown,
                                            ): input is typeof M0.Type & typeof M1.Type =>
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
                                                        (value) =>
                                                          typeof value === 'object' &&
                                                          value !== null &&
                                                          !Array.isArray(value),
                                                      )
                                                        ? Object.assign({}, ...values)
                                                        : values[0]
                                                      return isAll(merged)
                                                        ? Effect.succeed(merged)
                                                        : Effect.fail(
                                                            new SchemaIssue.InvalidValue(
                                                              undefined,
                                                              merged,
                                                            ),
                                                          )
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
                                                'A [group-setting value][setting-values] defining the set of users who\nhave permission to [manage this group][manage-user-groups]. Only present\nif this user group permission setting changed.\n\n**Changes**: New in Zulip 10.0 (feature level 283).\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n[manage-user-groups]: /help/manage-user-groups\n',
                                            })
                                            const isAll = (
                                              input: unknown,
                                            ): input is typeof M0.Type & typeof M1.Type =>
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
                                                        (value) =>
                                                          typeof value === 'object' &&
                                                          value !== null &&
                                                          !Array.isArray(value),
                                                      )
                                                        ? Object.assign({}, ...values)
                                                        : values[0]
                                                      return isAll(merged)
                                                        ? Effect.succeed(merged)
                                                        : Effect.fail(
                                                            new SchemaIssue.InvalidValue(
                                                              undefined,
                                                              merged,
                                                            ),
                                                          )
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
                                                'A [group-setting value][setting-values] defining the set of users who\nhave permission to [mention this user group][mentions]. Only present\nif this user group permission setting changed.\n\n**Changes**: Before Zulip 9.0 (feature level 258), this setting was\nalways the integer form of a [group-setting value][setting-values].\n\nBefore Zulip 8.0 (feature level 198), this setting was named\n`can_mention_group_id`.\n\nNew in Zulip 8.0 (feature level 191). Previously, groups could be\nmentioned only if they were not [system groups][system-groups].\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n[mentions]: /help/mention-a-user-or-group\n',
                                            })
                                            const isAll = (
                                              input: unknown,
                                            ): input is typeof M0.Type & typeof M1.Type =>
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
                                                        (value) =>
                                                          typeof value === 'object' &&
                                                          value !== null &&
                                                          !Array.isArray(value),
                                                      )
                                                        ? Object.assign({}, ...values)
                                                        : values[0]
                                                      return isAll(merged)
                                                        ? Effect.succeed(merged)
                                                        : Effect.fail(
                                                            new SchemaIssue.InvalidValue(
                                                              undefined,
                                                              merged,
                                                            ),
                                                          )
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
                                                'A [group-setting value][setting-values] defining the set of users who\nhave permission to remove members from this group. Only present if this\nuser group permission setting changed.\n\n**Changes**: New in Zulip 10.0 (feature level 324). Previously, this\npermission was controlled by the `can_manage_group` setting.\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n',
                                            })
                                            const isAll = (
                                              input: unknown,
                                            ): input is typeof M0.Type & typeof M1.Type =>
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
                                                        (value) =>
                                                          typeof value === 'object' &&
                                                          value !== null &&
                                                          !Array.isArray(value),
                                                      )
                                                        ? Object.assign({}, ...values)
                                                        : values[0]
                                                      return isAll(merged)
                                                        ? Effect.succeed(merged)
                                                        : Effect.fail(
                                                            new SchemaIssue.InvalidValue(
                                                              undefined,
                                                              merged,
                                                            ),
                                                          )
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
                                              'description',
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
                                      .annotate({
                                        description:
                                          'Dictionary containing the changed details of the user group.\n',
                                      }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'group_id', 'data'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event sent to all users in a Zulip organization\nwhen a property of a user group is changed.\n\nFor group deactivation and reactivation, this event\nis only sent if `include_deactivated_groups` client\ncapability is set to `true`.\n\nApart from the reactivation event described above,\nfor an already deactivated group only the event for\nrenaming the group is affected by the\n`include_deactivated_groups` client capability. It\nis not sent to clients with the capability set to\n`false`. Events for other property changes to a\ndeactivated group, such as description and permission\nsettings, are sent to every client regardless of the\n`include_deactivated_groups` client capability.\n\nThis event is also sent when deactivating or reactivating\na user for settings set to anonymous user groups which the\nuser is direct member of. When deactivating the user, event\nis only sent to users who cannot access the deactivated user.\n\n**Changes**: Starting with Zulip 10.0 (feature level 303), this\nevent can also be sent when deactivating or reactivating a user.\n\nPrior to Zulip 10.0 (feature level 294), this event was sent to\nall clients when a user group was deactivated.\n',
                                  jsonSchemaExamples: [
                                    {
                                      type: 'user_group',
                                      op: 'update',
                                      group_id: 2,
                                      data: {
                                        description:
                                          "Mention this group to get the security team's attention.",
                                      },
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('user_group')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('add_members')),
                                  group_id: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'The ID of the user group with new members.\n',
                                    }),
                                  ),
                                  user_ids: Schema.optionalKey(
                                    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                                      description:
                                        'Array containing the IDs of the users who have been added\nto the user group.\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'group_id', 'user_ids'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event sent to all users when users have been added to a user group.\n\nThis event is also sent when reactivating a user for all the user\ngroups the reactivated user was a member of before being deactivated.\n\n**Changes**: Starting with Zulip 10.0 (feature level 303), this\nevent can also be sent when reactivating a user.\n',
                                  jsonSchemaExamples: [
                                    {
                                      type: 'user_group',
                                      op: 'add_members',
                                      group_id: 2,
                                      user_ids: [10],
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('user_group')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('remove_members')),
                                  group_id: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description:
                                        'The ID of the user group whose details have changed.\n',
                                    }),
                                  ),
                                  user_ids: Schema.optionalKey(
                                    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                                      description:
                                        'Array containing the IDs of the users who have been removed\nfrom the user group.\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'group_id', 'user_ids'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event sent to all users when users have been removed from\na user group.\n\nThis event is also sent when deactivating a user, for all\nthe user groups the deactivated user is a member of, but only\nto the users who cannot access the deactivated user.\n\n**Changes**: Starting with Zulip 10.0 (feature level 303),\nthis event can also be sent when deactivating a user.\n',
                                  jsonSchemaExamples: [
                                    {
                                      type: 'user_group',
                                      op: 'remove_members',
                                      group_id: 2,
                                      user_ids: [10],
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('user_group')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('add_subgroups')),
                                  group_id: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description:
                                        'The ID of the user group whose details have changed.\n',
                                    }),
                                  ),
                                  direct_subgroup_ids: Schema.optionalKey(
                                    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                                      description:
                                        'Array containing the IDs of the subgroups that have been added\nto the user group.\n\n**Changes**: New in Zulip 6.0 (feature level 131).\nPreviously, this was called `subgroup_ids`, but\nclients can ignore older events as this feature level\npredates subgroups being fully implemented.\n',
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
                                        'type',
                                        'op',
                                        'group_id',
                                        'direct_subgroup_ids',
                                      ].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event sent to all users when subgroups have been added to\na user group.\n\n**Changes**: New in Zulip 6.0 (feature level 127).\n',
                                  jsonSchemaExamples: [
                                    {
                                      type: 'user_group',
                                      op: 'add_subgroups',
                                      group_id: 2,
                                      direct_subgroup_ids: [10],
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('user_group')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('remove_subgroups')),
                                  group_id: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description:
                                        'The ID of the user group whose details have changed.\n',
                                    }),
                                  ),
                                  direct_subgroup_ids: Schema.optionalKey(
                                    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                                      description:
                                        'Array containing the IDs of the subgroups that have been\nremoved from the user group.\n\n**Changes**: New in Zulip 6.0 (feature level 131).\nPreviously, this was called `subgroup_ids`, but\nclients can ignore older events as this feature level\npredates subgroups being fully implemented.\n',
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
                                        'type',
                                        'op',
                                        'group_id',
                                        'direct_subgroup_ids',
                                      ].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event sent to all users when subgroups have been removed from\na user group.\n\n**Changes**: New in Zulip 6.0 (feature level 127).\n',
                                  jsonSchemaExamples: [
                                    {
                                      type: 'user_group',
                                      op: 'remove_subgroups',
                                      group_id: 2,
                                      direct_subgroup_ids: [10],
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('user_group')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('remove')),
                                  group_id: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'The ID of the group which has been deleted.\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'group_id'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event sent when a user group is deactivated but only to clients\nwith `include_deactivated_groups` client capability set to `false`.\n\n**Changes**: Prior to Zulip 10.0 (feature level 294), this\nevent was sent when a user group was deleted.\n',
                                  jsonSchemaExamples: [
                                    { type: 'user_group', op: 'remove', group_id: 2, id: 0 },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('realm_linkifiers')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  realm_linkifiers: Schema.optionalKey(
                                    Schema.Array(
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          pattern: Schema.optionalKey(
                                            Schema.String.annotate({
                                              description:
                                                'The [Python regular expression](https://docs.python.org/3/howto/regex.html)\nthat represents the pattern that should be linkified by this linkifier.\n',
                                            }),
                                          ),
                                          url_template: Schema.optionalKey(
                                            Schema.String.annotate({
                                              description:
                                                'The [RFC 6570](https://www.rfc-editor.org/rfc/rfc6570.html) compliant\nURL template to be used for linkifying matches.\n\n**Changes**: New in Zulip 7.0 (feature level 176). This replaced `url_format`,\nwhich contained a URL format string.\n',
                                            }),
                                          ),
                                          id: Schema.optionalKey(
                                            Schema.Number.check(Schema.isInt()).annotate({
                                              description: 'The ID of the linkifier.\n',
                                            }),
                                          ),
                                          example_input: Schema.optionalKey(
                                            Schema.NullOr(Schema.String).annotate({
                                              description:
                                                "An example input string that matches the linkifier's pattern.\nThis is required for reverse linkifiers.\n\n**Changes**: New in Zulip 12.0 (feature level 471).\n",
                                            }),
                                          ),
                                          reverse_template: Schema.optionalKey(
                                            Schema.NullOr(Schema.String).annotate({
                                              description:
                                                'A simple template using `{variable}` for variables that can\nbe used to generate the Markdown linkifier syntax, given a\nURL matching the URL template.\n\n`{{ "{{/}}" }}` can be used for literal `{/}` characters.\n\n**Changes**: New in Zulip 12.0 (feature level 471).\n',
                                            }),
                                          ),
                                          alternative_url_templates: Schema.optionalKey(
                                            Schema.Array(Schema.String).annotate({
                                              description:
                                                'An array of additional [RFC 6570][rfc6570] compliant URL\ntemplate strings that are used for reverse linkification\n(converting pasted URLs to linkifier pattern text). These\ntemplates have no effect on forward linkification.\n\n[rfc6570]: https://www.rfc-editor.org/rfc/rfc6570.html\n\n**Changes**: New in Zulip 12.0 (feature level e2b257).\n',
                                            }),
                                          ),
                                        }),
                                        [Schema.Record(Schema.String, Schema.Unknown)],
                                      ).check(
                                        Schema.makeFilter((input) =>
                                          Object.keys(input).every((key) =>
                                            [
                                              'pattern',
                                              'url_template',
                                              'id',
                                              'example_input',
                                              'reverse_template',
                                              'alternative_url_templates',
                                            ].includes(key),
                                          ),
                                        ),
                                      ),
                                    ).annotate({
                                      description:
                                        'An ordered array of dictionaries where each dictionary contains\ndetails about a single linkifier.\n\nClients should always process linkifiers in the order given;\nthis is important if the realm has linkifiers with overlapping\npatterns. The order can be modified using [`PATCH\n/realm/linkifiers`](/api/reorder-linkifiers).\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'realm_linkifiers'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event sent to all users in a Zulip organization when the\nset of configured [linkifiers](/help/add-a-custom-linkifier)\nfor the organization has changed.\n\nProcessing this event is important for doing Markdown local echo\ncorrectly.\n\nClients will not receive this event unless the event queue is\nregistered with the client capability\n`{"linkifier_url_template": true}`.\nSee [`POST /register`](/api/register-queue#parameter-client_capabilities)\nfor how client capabilities can be specified.\n\n**Changes**: Before Zulip 7.0 (feature level 176), the\n`linkifier_url_template` client capability was not required. The\nrequirement was added because linkifiers were updated to contain\na URL template instead of a URL format string, which was not a\nbackwards-compatible change.\n\nNew in Zulip 4.0 (feature level 54), replacing the deprecated\n`realm_filters` event type.\n',
                                  jsonSchemaExamples: [
                                    {
                                      type: 'realm_linkifiers',
                                      realm_linkifiers: [
                                        {
                                          pattern: '#(?P<id>[123])',
                                          url_template: 'https://realm.com/my_realm_filter/{id}',
                                          id: 1,
                                          example_input: '#1234',
                                          reverse_template: '#{id}',
                                          alternative_url_templates: [
                                            'https://realm.com/my_realm_filter/issue/{id}',
                                          ],
                                        },
                                      ],
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('realm_filters')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  realm_filters: Schema.optionalKey(
                                    Schema.Array(
                                      Schema.Array(
                                        Schema.Union([
                                          Schema.Number.check(Schema.isInt()),
                                          Schema.String,
                                        ]),
                                      ),
                                    ).annotate({
                                      description:
                                        'An array of tuples, where each tuple described a linkifier. The first\nelement of the tuple was a string regex pattern which represented the\npattern to be linkified on matching, for example `"#(?P<id>[123])"`.\nThe second element was the URL format string that the pattern should be\nlinkified with. A URL format string for the above example would be\n`"https://realm.com/my_realm_filter/%(id)s"`. And the third element\nwas the ID of the realm filter.\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'realm_filters'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Legacy event type that is no longer sent to clients. Previously, sent\nto all users in a Zulip organization when the set of configured\n[linkifiers](/help/add-a-custom-linkifier) for the organization was\nchanged.\n\n**Changes**: Prior to Zulip 7.0 (feature level 176), this event type\nwas sent to clients.\n\n**Deprecated** in Zulip 4.0 (feature level 54), and replaced by the\n`realm_linkifiers` event type, which has a clearer name and format.\n',
                                  jsonSchemaExamples: [
                                    { type: 'realm_filters', realm_filters: [], id: 0 },
                                  ],
                                  jsonSchemaDeprecated: true,
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('realm_playgrounds')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  realm_playgrounds: Schema.optionalKey(
                                    Schema.Array(RealmPlaygroundSchema).annotate({
                                      description:
                                        'An array of dictionaries where each dictionary contains\ndata about a single playground entry.\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'realm_playgrounds'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event sent to all users in a Zulip organization when the\nset of configured [code playgrounds](/help/code-blocks#code-playgrounds)\nfor the organization has changed.\n\n**Changes**: New in Zulip 4.0 (feature level 49).\n',
                                  jsonSchemaExamples: [
                                    {
                                      type: 'realm_playgrounds',
                                      realm_playgrounds: [
                                        {
                                          id: 1,
                                          name: 'Python playground',
                                          pygments_language: 'Python',
                                          url_template: 'https://python.example.com',
                                        },
                                      ],
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('realm_emoji')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('add')),
                                  emoji: Schema.optionalKey(RealmEmojiSchema),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'emoji'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event sent to all users in a Zulip organization when\na [custom emoji](/help/custom-emoji) has been added.\n\nOnly sent to clients that set the\n`individual_emoji_changes` client capability.\n\n**Changes**: New in Zulip 12.0 (feature level 491),\nreplacing half of the functionality of the\n`realm_emoji/update` event.\n',
                                  jsonSchemaExamples: [
                                    {
                                      type: 'realm_emoji',
                                      op: 'add',
                                      emoji: {
                                        id: '2',
                                        name: 'my_emoji',
                                        source_url: '/user_avatars/2/emoji/images/2.png',
                                        still_url: null,
                                        deactivated: false,
                                        author_id: 11,
                                      },
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: EventIdSchemaSchema,
                                  type: (() => {
                                    const M0 = EventTypeSchemaSchema
                                    const M1 = Schema.Literal('realm_emoji')
                                    const isAll = (
                                      input: unknown,
                                    ): input is typeof M0.Type & typeof M1.Type =>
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
                                                (value) =>
                                                  typeof value === 'object' &&
                                                  value !== null &&
                                                  !Array.isArray(value),
                                              )
                                                ? Object.assign({}, ...values)
                                                : values[0]
                                              return isAll(merged)
                                                ? Effect.succeed(merged)
                                                : Effect.fail(
                                                    new SchemaIssue.InvalidValue(undefined, merged),
                                                  )
                                            }),
                                          ),
                                        ),
                                        encode: SchemaGetter.passthrough({ strict: false }),
                                      }),
                                    )
                                  })(),
                                  op: Schema.Literal('update_one'),
                                  emoji_id: Schema.String.annotate({
                                    description: 'The ID of the custom emoji being updated.\n',
                                  }),
                                  data: Schema.StructWithRest(
                                    Schema.Struct({
                                      deactivated: Schema.optionalKey(
                                        Schema.Boolean.annotate({
                                          description:
                                            'Whether the custom emoji has been deactivated.\n',
                                        }),
                                      ),
                                    }),
                                    [Schema.Record(Schema.String, Schema.Unknown)],
                                  )
                                    .check(
                                      Schema.makeFilter((input) =>
                                        Object.keys(input).every((key) =>
                                          ['deactivated'].includes(key),
                                        ),
                                      ),
                                    )
                                    .annotate({
                                      description:
                                        'And object containing the properties that have changed.\n',
                                    }),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'emoji_id', 'data'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event sent to all users in a Zulip organization when\na property of a [custom emoji](/help/custom-emoji) has\nbeen changed. Only the fields being updated are included\nin the event.\n\nCurrently, the only property that can be updated is\n`deactivated`, but this may be extended in the future.\n\nOnly sent to clients that set the\n`individual_emoji_changes` client capability.\n\n**Changes**: New in Zulip 12.0 (feature level 491),\nreplacing half of the functionality of the\n`realm_emoji/update` event.\n',
                                  jsonSchemaExamples: [
                                    {
                                      type: 'realm_emoji',
                                      op: 'update_one',
                                      emoji_id: '2',
                                      data: { deactivated: true },
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('realm_emoji')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('update')),
                                  realm_emoji: Schema.optionalKey(
                                    Schema.Record(Schema.String, RealmEmojiSchema).annotate({
                                      description:
                                        'An object in which keys are RealmEmoji ids, and the\nvalues describe the custom emoji for that id.\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'realm_emoji'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event sent to all users in a Zulip organization when\na [custom emoji](/help/custom-emoji) has been updated,\ntypically when a new emoji has been added or an old one\nhas been deactivated. The event contains all custom emoji\nconfigured for the organization, not just the updated\ncustom emoji.\n\nThis legacy event is sent to clients that do not set\nthe `individual_emoji_changes` client capability.\n\n**Changes**: Before Zulip 12.0 (feature level\n491), this was the only format of\n`realm_emoji` event sent. Clients should set the\n`individual_emoji_changes` capability and handle\n`realm_emoji/add` and `realm_emoji/edit` events\ninstead.\n',
                                  jsonSchemaExamples: [
                                    {
                                      type: 'realm_emoji',
                                      op: 'update',
                                      realm_emoji: {
                                        '1': {
                                          id: '1',
                                          name: 'green_tick',
                                          source_url: '/user_avatars/2/emoji/images/1.png',
                                          deactivated: false,
                                          author_id: 11,
                                        },
                                        '2': {
                                          id: '2',
                                          name: 'my_emoji',
                                          source_url: '/user_avatars/2/emoji/images/2.png',
                                          deactivated: true,
                                          author_id: 11,
                                        },
                                      },
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('realm_domains')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('add')),
                                  realm_domain: Schema.optionalKey(
                                    (() => {
                                      const M0 = RealmDomainSchema
                                      const M1 = Schema.Unknown.annotate({
                                        description:
                                          'Object containing details of the newly added domain.\n',
                                      })
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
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
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'realm_domain'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event sent to all users in a Zulip organization when a new domain has been\nadded to the set of [allowed domains for account creation and email\nchanges](/help/restrict-account-creation#configuring-email-domain-restrictions).\n',
                                  jsonSchemaExamples: [
                                    {
                                      type: 'realm_domains',
                                      op: 'add',
                                      realm_domain: {
                                        domain: 'zulip.org',
                                        allow_subdomains: false,
                                      },
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('realm_domains')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('change')),
                                  realm_domain: Schema.optionalKey(
                                    (() => {
                                      const M0 = RealmDomainSchema
                                      const M1 = Schema.Unknown.annotate({
                                        description:
                                          'Object containing details of the edited domain.\n',
                                      })
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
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
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'realm_domain'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event sent to all users in a Zulip organization when the set of\n[allowed domains for account creation and email\nchanges](/help/restrict-account-creation#configuring-email-domain-restrictions)\nhas changed.\n',
                                  jsonSchemaExamples: [
                                    {
                                      type: 'realm_domains',
                                      op: 'change',
                                      realm_domain: { domain: 'zulip.org', allow_subdomains: true },
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('realm_domains')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('remove')),
                                  domain: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description: 'The domain to be removed.\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'domain'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event sent to all users in a Zulip organization when a domain has been\nremoved from the set of [allowed domains for account creation and email\nchanges](/help/restrict-account-creation#configuring-email-domain-restrictions).\n',
                                  jsonSchemaExamples: [
                                    {
                                      type: 'realm_domains',
                                      op: 'remove',
                                      domain: 'zulip.org',
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('realm_export')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  exports: Schema.optionalKey(
                                    Schema.Array(RealmExportSchema).annotate({
                                      description:
                                        'An array of dictionaries where each dictionary contains\ndetails about a data export of the organization.\n\n**Changes**: Prior to Zulip 10.0 (feature level 304), `export_type`\nparameter was not present as only public data export was supported via API.\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'exports'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event sent to organization administrators when the\nstatus of a public or standard\n[data export](/help/export-your-organization)\nin the organization changes.\n',
                                  jsonSchemaExamples: [
                                    {
                                      type: 'realm_export',
                                      exports: [
                                        {
                                          id: 107,
                                          export_time: 1594825443.656797,
                                          acting_user_id: 10,
                                          export_url: null,
                                          deleted_timestamp: null,
                                          failed_timestamp: 1594825444.436336,
                                          pending: false,
                                          export_from_prior_server: false,
                                          export_type: 'public',
                                        },
                                      ],
                                      id: 1,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('realm_export_consent')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  user_id: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description:
                                        'The ID of the user whose setting was changed.\n',
                                    }),
                                  ),
                                  consented: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description:
                                        'Whether the user has consented for their private data export.\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'user_id', 'consented'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event sent to administrators when the [data export\nconsent][help-export-consent] status for a user changes, whether due\nto a user changing their consent preferences or a user being created\nor reactivated (since user creation/activation events do not contain\nthese data).\n\n[help-export-consent]: /help/export-your-organization#configure-whether-administrators-can-export-your-private-data\n\n**Changes**: New in Zulip 10.0 (feature level 312). Previously,\nthere was not event available to administrators with these data.\n',
                                  jsonSchemaExamples: [
                                    { type: 'realm_export_consent', user_id: 1, consented: true },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('realm_bot')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('add')),
                                  bot: Schema.optionalKey(BotSchema),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'bot'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event sent to users who can administer a newly created bot\nuser. Clients will also receive a `realm_user` event that\ncontains basic details (but not the API key).\n\nThe `realm_user` events are sufficient for clients that\nonly need to interact with the bot; this `realm_bot` event\ntype is relevant only for administering bots.\n\nOnly organization administrators and the user who owns the bot will\nreceive this event.\n',
                                  jsonSchemaExamples: [
                                    {
                                      type: 'realm_bot',
                                      op: 'add',
                                      bot: {
                                        user_id: 36,
                                        default_sending_stream: null,
                                        default_events_register_stream: null,
                                        default_all_public_streams: false,
                                        services: [],
                                      },
                                      id: 1,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('realm_bot')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('update')),
                                  bot: Schema.optionalKey(
                                    (() => {
                                      const M0 = Schema.Unknown.annotate({
                                        description:
                                          'Object containing details about the changed bot.\nIt contains two properties: the user ID of the bot and\nthe property to be changed. The changed property is one\nof the remaining properties listed below.\n',
                                      })
                                      const M1 = BasicBotSchema
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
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
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'bot'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    "Event sent to users who can administer a bot user when the bot is\nconfigured. Clients may also receive a `realm_user` event that\nfor changes in public data about the bot (name, etc.).\n\nThe `realm_user` events are sufficient for clients that\nonly need to interact with the bot; this `realm_bot` event\ntype is relevant only for administering bots.\n\nOnly organization administrators and the user who owns the bot will\nreceive this event.\n\n**Changes**: Starting from Zulip 12.0 (feature level 474),\nthis event is not sent when updating bot's avatar, email, name or\nowner and also when reactivating or deactivating a bot.\n\nStarting from Zulip 12.0 (feature level 474), this event is\nno longer sent when a bot's API key is regenerated. Clients now\nuse [`GET /bots/{bot_id}/api_key`](/api/get-bot-api-key) to get\napi key for the bot.\n",
                                  jsonSchemaExamples: [
                                    {
                                      type: 'realm_bot',
                                      op: 'update',
                                      bot: {
                                        user_id: 37,
                                        services: [
                                          {
                                            base_url: 'http://hostname.domain2.com',
                                            interface: 2,
                                            token: 'grr8I2APXRmVL0FRTMRYAE4DRPQ5Wlaw',
                                          },
                                        ],
                                      },
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('realm_bot')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('remove')),
                                  bot: Schema.optionalKey(
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        user_id: Schema.optionalKey(
                                          Schema.Number.check(Schema.isInt()).annotate({
                                            description: 'The user ID of the deactivated bot.\n',
                                          }),
                                        ),
                                        full_name: Schema.optionalKey(
                                          Schema.String.annotate({
                                            description: 'The full name of the deactivated bot.\n',
                                          }),
                                        ),
                                      }),
                                      [Schema.Record(Schema.String, Schema.Unknown)],
                                    )
                                      .check(
                                        Schema.makeFilter((input) =>
                                          Object.keys(input).every((key) =>
                                            ['user_id', 'full_name'].includes(key),
                                          ),
                                        ),
                                      )
                                      .annotate({
                                        description:
                                          'Object containing details about the deactivated bot.\n',
                                      }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'bot'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event sent to all users when a bot has been deactivated.\n\n**Changes**: Deprecated and no longer sent since Zulip 8.0 (feature level 222).\n\nPreviously, this event was sent to all users in a Zulip organization when a\nbot was deactivated.\n',
                                  jsonSchemaExamples: [
                                    {
                                      type: 'realm_bot',
                                      op: 'remove',
                                      bot: { user_id: 35, full_name: 'Foo Bot' },
                                      id: 1,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('realm_bot')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('delete')),
                                  bot: Schema.optionalKey(
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        user_id: Schema.optionalKey(
                                          Schema.Number.check(Schema.isInt()).annotate({
                                            description: 'The user ID of the bot.\n',
                                          }),
                                        ),
                                      }),
                                      [Schema.Record(Schema.String, Schema.Unknown)],
                                    )
                                      .check(
                                        Schema.makeFilter((input) =>
                                          Object.keys(input).every((key) =>
                                            ['user_id'].includes(key),
                                          ),
                                        ),
                                      )
                                      .annotate({
                                        description: 'Object containing details about the bot.\n',
                                      }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'bot'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    "Event sent to the previous owner of a bot when the bot's\nowner is changed, unless the previous owner is an\norganization administrator or is deactivated.\n",
                                  jsonSchemaExamples: [
                                    {
                                      type: 'realm_bot',
                                      op: 'delete',
                                      bot: { user_id: 35 },
                                      id: 1,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('realm')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('update')),
                                  property: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description: 'The name of the property that was changed.\n',
                                    }),
                                  ),
                                  value: Schema.optionalKey(
                                    Schema.Union([
                                      Schema.String,
                                      Schema.Boolean,
                                      Schema.NullOr(Schema.Number.check(Schema.isInt())),
                                    ]).annotate({
                                      description: 'The new value of the property.\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'property', 'value'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'The simpler of two possible event types sent to all users\nin a Zulip organization when the configuration of the\norganization (realm) has changed.\n\nOften individual settings are migrated from this format to\nthe [realm/update_dict](#realm-update_dict) event format when additional realm\nsettings are added whose values are coupled to each other\nin some way. The specific values supported by this event\ntype are documented in the [realm/update_dict](#realm-update_dict)\ndocumentation.\n\nA correct client implementation should convert these\nevents into the corresponding [realm/update_dict](#realm-update_dict)\nevent and then process that.\n\n**Changes**: Removed the `rendered_description` property in\nZulip 12.0 (feature level 464). It had been briefly present only\nsince feature level 462 and can be safely ignored by all clients.\n\nRemoved `extra_data` optional property in Zulip 10.0 (feature level 306).\nThe `extra_data` used to include an `upload_quota` field when changed\nproperty was `plan_type`. The server now sends a standard\n`realm/update_dict` event for plan changes.\n',
                                  jsonSchemaExamples: [
                                    {
                                      type: 'realm',
                                      op: 'update',
                                      property: 'disallow_disposable_email_addresses',
                                      value: false,
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('realm')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('deactivated')),
                                  realm_id: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'The ID of the deactivated realm.\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'realm_id'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event sent to all users in a Zulip organization when the\norganization (realm) is deactivated. Its main purpose is to\nflush active longpolling connections so clients can immediately\nshow the organization as deactivated.\n\nClients cannot rely on receiving this event, because they will\nno longer be able to authenticate to the Zulip API due to the\ndeactivation, and thus can miss it if they did not have an active\nlongpolling connection at the moment of deactivation.\n\nCorrect handling of realm deactivations requires that clients\nparse authentication errors from GET /events; if that is done\ncorrectly, the client can ignore this event type and rely on its\nhandling of the `GET /events` request it will do immediately\nafter processing this batch of events.\n',
                                  jsonSchemaExamples: [
                                    { type: 'realm', op: 'deactivated', realm_id: 2, id: 0 },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('restart')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  zulip_version: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'The Zulip version number, in the format where this appears\nin the [server_settings](/api/get-server-settings) and\n[register](/api/register-queue) responses.\n\n**Changes**: New in Zulip 4.0 (feature level 59).\n',
                                    }),
                                  ),
                                  zulip_merge_base: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'The Zulip merge base number, in the format where this appears\nin the [server_settings](/api/get-server-settings) and\n[register](/api/register-queue) responses.\n\n**Changes**: New in Zulip 5.0 (feature level 88).\n',
                                    }),
                                  ),
                                  zulip_feature_level: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description:
                                        "The [Zulip feature level](/api/changelog) of the server\nafter the restart.\n\nClients should use this to update their tracking of the\nserver's capabilities, and may choose to refetch their state\nand create a new event queue when the API feature level has\nchanged in a way that the client finds significant. Clients\nchoosing to do so must implement a random delay strategy to\nspread such restarts over 5 or more minutes to avoid creating\na synchronized thundering herd effect.\n\n**Changes**: New in Zulip 4.0 (feature level 59).\n",
                                    }),
                                  ),
                                  server_generation: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'The timestamp at which the server started.\n',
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
                                        'type',
                                        'zulip_version',
                                        'zulip_merge_base',
                                        'zulip_feature_level',
                                        'server_generation',
                                      ].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    "Event sent to all the users whenever the Zulip server restarts.\n\nSpecifically, this event is sent whenever the Tornado process\nfor the user is restarted; in particular, this will always happen\nwhen the Zulip server is upgraded.\n\nClients should use this event to update their tracking of the\nserver's capabilities, and to decide if they wish to get a new\nevent queue after a server upgrade. Clients doing so must\nimplement a random delay strategy to spread such restarts over 5\nminutes or more to avoid creating a synchronized thundering herd\neffect.\n\n**Changes**: Removed the `immediate` flag, which was only used by\nweb clients in development, in Zulip 9.0 (feature level 240).\n",
                                  jsonSchemaExamples: [
                                    {
                                      id: 0,
                                      server_generation: 1619334181,
                                      type: 'restart',
                                      zulip_feature_level: 57,
                                      zulip_version: '5.0-dev-1650-gc3fd37755f',
                                      zulip_merge_base: '5.0-dev-1646-gea6b21cd8c',
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('web_reload_client')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  immediate: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description:
                                        'Whether the client should fetch a new event queue immediately,\nrather than using a backoff strategy to avoid thundering herds.\nA Zulip development server uses this parameter to reload\nclients immediately.\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'immediate'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'An event which signals the official Zulip web/desktop app to update,\nby reloading the page and fetching a new queue; this will generally\nfollow a `restart` event. Clients which do not obtain their code\nfrom the server (e.g. mobile and terminal clients, which store their\ncode locally) should ignore this event.\n\nClients choosing to reload the application must implement a random\ndelay strategy to spread such restarts over 5 or more minutes to\navoid creating a synchronized thundering herd effect.\n\n**Changes**: New in Zulip 9.0 (feature level 240).\n',
                                  jsonSchemaExamples: [
                                    { id: 0, type: 'web_reload_client', immediate: true },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('realm')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('update_dict')),
                                  property: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'Always `"default"`. Present for backwards-compatibility with older\nclients that predate the `update_dict` event style.\n\n**Deprecated** and will be removed in a future release.\n',
                                      jsonSchemaDeprecated: true,
                                    }),
                                  ),
                                  data: Schema.optionalKey(
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        allow_message_editing: Schema.optionalKey(
                                          Schema.Boolean.annotate({
                                            description:
                                              "Whether this organization's [message edit policy][config-message-editing]\nallows editing the content of messages.\n\nSee [`PATCH /messages/{message_id}`](/api/update-message) for details and\nhistory of how message editing permissions work.\n\n[config-message-editing]: /help/restrict-message-editing-and-deletion\n",
                                          }),
                                        ),
                                        authentication_methods: Schema.optionalKey(
                                          Schema.Record(
                                            Schema.String,
                                            RealmAuthenticationMethodSchema,
                                          ).annotate({
                                            description:
                                              'Dictionary of authentication method keys mapped to dictionaries that\ndescribe the properties of the named authentication method for the\norganization - its enabled status and availability for use by the\norganization.\n\nClients should use this to implement server-settings UI to change which\nmethods are enabled for the organization. For authentication UI itself,\nclients should use the pre-authentication metadata returned by\n[`GET /server_settings`](/api/get-server-settings).\n\n**Changes**: In Zulip 9.0 (feature level 243), the values in this\ndictionary were changed. Previously, the values were a simple boolean\nindicating whether the backend is enabled or not.\n',
                                          }),
                                        ),
                                        can_access_all_users_group: Schema.optionalKey(
                                          (() => {
                                            const M0 = GroupSettingValueSchema
                                            const M1 = Schema.Unknown.annotate({
                                              description:
                                                'A [group-setting value](/api/group-setting-values) defining the\nset of users who are allowed to access all users in the\norganization.\n\n**Changes**: Prior to Zulip 10.0 (feature level 314), this value used\nto be of type integer and did not accept anonymous user groups.\n\nNew in Zulip 8.0 (feature level 225).\n',
                                            })
                                            const isAll = (
                                              input: unknown,
                                            ): input is typeof M0.Type & typeof M1.Type =>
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
                                                        (value) =>
                                                          typeof value === 'object' &&
                                                          value !== null &&
                                                          !Array.isArray(value),
                                                      )
                                                        ? Object.assign({}, ...values)
                                                        : values[0]
                                                      return isAll(merged)
                                                        ? Effect.succeed(merged)
                                                        : Effect.fail(
                                                            new SchemaIssue.InvalidValue(
                                                              undefined,
                                                              merged,
                                                            ),
                                                          )
                                                    }),
                                                  ),
                                                ),
                                                encode: SchemaGetter.passthrough({ strict: false }),
                                              }),
                                            )
                                          })(),
                                        ),
                                        can_create_groups: Schema.optionalKey(
                                          (() => {
                                            const M0 = GroupSettingValueSchema
                                            const M1 = Schema.Unknown.annotate({
                                              description:
                                                'A [group-setting value](/api/group-setting-values) defining\nthe set of users who have permission to create user\ngroups in this organization.\n\n**Changes**: New in Zulip 10.0 (feature level 299). Previously\n`user_group_edit_policy` field used to control the permission\nto create user groups.\n',
                                            })
                                            const isAll = (
                                              input: unknown,
                                            ): input is typeof M0.Type & typeof M1.Type =>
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
                                                        (value) =>
                                                          typeof value === 'object' &&
                                                          value !== null &&
                                                          !Array.isArray(value),
                                                      )
                                                        ? Object.assign({}, ...values)
                                                        : values[0]
                                                      return isAll(merged)
                                                        ? Effect.succeed(merged)
                                                        : Effect.fail(
                                                            new SchemaIssue.InvalidValue(
                                                              undefined,
                                                              merged,
                                                            ),
                                                          )
                                                    }),
                                                  ),
                                                ),
                                                encode: SchemaGetter.passthrough({ strict: false }),
                                              }),
                                            )
                                          })(),
                                        ),
                                        can_create_bots_group: Schema.optionalKey(
                                          (() => {
                                            const M0 = GroupSettingValueSchema
                                            const M1 = Schema.Unknown.annotate({
                                              description:
                                                'A [group-setting value](/api/group-setting-values) defining\nthe set of users who have permission to create all types of bot users\nin the organization. See also `can_create_write_only_bots_group`.\n\n**Changes**: New in Zulip 10.0 (feature level 344). Previously, this\npermission was controlled by the enum `bot_creation_policy`. Values\nwere 1=Members, 2=Generic bots limited to administrators, 3=Administrators.\n',
                                            })
                                            const isAll = (
                                              input: unknown,
                                            ): input is typeof M0.Type & typeof M1.Type =>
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
                                                        (value) =>
                                                          typeof value === 'object' &&
                                                          value !== null &&
                                                          !Array.isArray(value),
                                                      )
                                                        ? Object.assign({}, ...values)
                                                        : values[0]
                                                      return isAll(merged)
                                                        ? Effect.succeed(merged)
                                                        : Effect.fail(
                                                            new SchemaIssue.InvalidValue(
                                                              undefined,
                                                              merged,
                                                            ),
                                                          )
                                                    }),
                                                  ),
                                                ),
                                                encode: SchemaGetter.passthrough({ strict: false }),
                                              }),
                                            )
                                          })(),
                                        ),
                                        can_create_write_only_bots_group: Schema.optionalKey(
                                          (() => {
                                            const M0 = GroupSettingValueSchema
                                            const M1 = Schema.Unknown.annotate({
                                              description:
                                                'A [group-setting value](/api/group-setting-values) defining\nthe set of users who have permission to create bot users that\ncan only send messages in the organization, i.e. incoming webhooks,\nin addition to the users who are present in `can_create_bots_group`.\n\n**Changes**: New in Zulip 10.0 (feature level 344). Previously, this\npermission was controlled by the enum `bot_creation_policy`. Values\nwere 1=Members, 2=Generic bots limited to administrators, 3=Administrators.\n',
                                            })
                                            const isAll = (
                                              input: unknown,
                                            ): input is typeof M0.Type & typeof M1.Type =>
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
                                                        (value) =>
                                                          typeof value === 'object' &&
                                                          value !== null &&
                                                          !Array.isArray(value),
                                                      )
                                                        ? Object.assign({}, ...values)
                                                        : values[0]
                                                      return isAll(merged)
                                                        ? Effect.succeed(merged)
                                                        : Effect.fail(
                                                            new SchemaIssue.InvalidValue(
                                                              undefined,
                                                              merged,
                                                            ),
                                                          )
                                                    }),
                                                  ),
                                                ),
                                                encode: SchemaGetter.passthrough({ strict: false }),
                                              }),
                                            )
                                          })(),
                                        ),
                                        can_create_public_channel_group: Schema.optionalKey(
                                          (() => {
                                            const M0 = GroupSettingValueSchema
                                            const M1 = Schema.Unknown.annotate({
                                              description:
                                                'A [group-setting value](/api/group-setting-values) defining\nthe set of users who have permission to create public\nchannels in this organization.\n\n**Changes**: New in Zulip 9.0 (feature level 264). Previously\n`realm_create_public_stream_policy` field used to control the\npermission to create public channels.\n',
                                            })
                                            const isAll = (
                                              input: unknown,
                                            ): input is typeof M0.Type & typeof M1.Type =>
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
                                                        (value) =>
                                                          typeof value === 'object' &&
                                                          value !== null &&
                                                          !Array.isArray(value),
                                                      )
                                                        ? Object.assign({}, ...values)
                                                        : values[0]
                                                      return isAll(merged)
                                                        ? Effect.succeed(merged)
                                                        : Effect.fail(
                                                            new SchemaIssue.InvalidValue(
                                                              undefined,
                                                              merged,
                                                            ),
                                                          )
                                                    }),
                                                  ),
                                                ),
                                                encode: SchemaGetter.passthrough({ strict: false }),
                                              }),
                                            )
                                          })(),
                                        ),
                                        can_create_private_channel_group: Schema.optionalKey(
                                          (() => {
                                            const M0 = GroupSettingValueSchema
                                            const M1 = Schema.Unknown.annotate({
                                              description:
                                                'A [group-setting value](/api/group-setting-values) defining\nthe set of users who have permission to create private\nchannels in this organization.\n\n**Changes**: New in Zulip 9.0 (feature level 266). Previously\n`realm_create_private_stream_policy` field used to control the\npermission to create private channels.\n',
                                            })
                                            const isAll = (
                                              input: unknown,
                                            ): input is typeof M0.Type & typeof M1.Type =>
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
                                                        (value) =>
                                                          typeof value === 'object' &&
                                                          value !== null &&
                                                          !Array.isArray(value),
                                                      )
                                                        ? Object.assign({}, ...values)
                                                        : values[0]
                                                      return isAll(merged)
                                                        ? Effect.succeed(merged)
                                                        : Effect.fail(
                                                            new SchemaIssue.InvalidValue(
                                                              undefined,
                                                              merged,
                                                            ),
                                                          )
                                                    }),
                                                  ),
                                                ),
                                                encode: SchemaGetter.passthrough({ strict: false }),
                                              }),
                                            )
                                          })(),
                                        ),
                                        can_create_web_public_channel_group: Schema.optionalKey(
                                          (() => {
                                            const M0 = GroupSettingValueSchema
                                            const M1 = Schema.Unknown.annotate({
                                              description:
                                                'A [group-setting value](/api/group-setting-values) defining\nthe set of users who have permission to create web-public\nchannels in this organization.\n\n**Changes**: New in Zulip 10.0 (feature level 280). Previously\n`realm_create_web_public_stream_policy` field used to control\nthe permission to create web-public channels.\n',
                                            })
                                            const isAll = (
                                              input: unknown,
                                            ): input is typeof M0.Type & typeof M1.Type =>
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
                                                        (value) =>
                                                          typeof value === 'object' &&
                                                          value !== null &&
                                                          !Array.isArray(value),
                                                      )
                                                        ? Object.assign({}, ...values)
                                                        : values[0]
                                                      return isAll(merged)
                                                        ? Effect.succeed(merged)
                                                        : Effect.fail(
                                                            new SchemaIssue.InvalidValue(
                                                              undefined,
                                                              merged,
                                                            ),
                                                          )
                                                    }),
                                                  ),
                                                ),
                                                encode: SchemaGetter.passthrough({ strict: false }),
                                              }),
                                            )
                                          })(),
                                        ),
                                        can_add_custom_emoji_group: Schema.optionalKey(
                                          (() => {
                                            const M0 = Schema.Unknown.annotate({
                                              description:
                                                'A [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to add custom emoji in the organization.\n\n**Changes**: New in Zulip 10.0 (feature level 307). Previously, this\npermission was controlled by the enum `add_custom_emoji_policy`. Values\nwere 1=Members, 2=Admins, 3=Full members, 4=Moderators.\n\nBefore Zulip 5.0 (feature level 85), the `realm_add_emoji_by_admins_only`\nboolean setting controlled this permission; `true` corresponded to `Admins`,\nand `false` to `Everyone`.\n',
                                            })
                                            const M1 = GroupSettingValueSchema
                                            const isAll = (
                                              input: unknown,
                                            ): input is typeof M0.Type & typeof M1.Type =>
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
                                                        (value) =>
                                                          typeof value === 'object' &&
                                                          value !== null &&
                                                          !Array.isArray(value),
                                                      )
                                                        ? Object.assign({}, ...values)
                                                        : values[0]
                                                      return isAll(merged)
                                                        ? Effect.succeed(merged)
                                                        : Effect.fail(
                                                            new SchemaIssue.InvalidValue(
                                                              undefined,
                                                              merged,
                                                            ),
                                                          )
                                                    }),
                                                  ),
                                                ),
                                                encode: SchemaGetter.passthrough({ strict: false }),
                                              }),
                                            )
                                          })(),
                                        ),
                                        can_add_subscribers_group: Schema.optionalKey(
                                          (() => {
                                            const M0 = Schema.Unknown.annotate({
                                              description:
                                                'A [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to add subscribers to channels in the organization.\n\n**Changes**: New in Zulip 10.0 (feature level 341). Previously, this\npermission was controlled by the enum `invite_to_stream_policy`. Values\nwere 1=Members, 2=Admins, 3=Full members, 4=Moderators.\n',
                                            })
                                            const M1 = GroupSettingValueSchema
                                            const isAll = (
                                              input: unknown,
                                            ): input is typeof M0.Type & typeof M1.Type =>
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
                                                        (value) =>
                                                          typeof value === 'object' &&
                                                          value !== null &&
                                                          !Array.isArray(value),
                                                      )
                                                        ? Object.assign({}, ...values)
                                                        : values[0]
                                                      return isAll(merged)
                                                        ? Effect.succeed(merged)
                                                        : Effect.fail(
                                                            new SchemaIssue.InvalidValue(
                                                              undefined,
                                                              merged,
                                                            ),
                                                          )
                                                    }),
                                                  ),
                                                ),
                                                encode: SchemaGetter.passthrough({ strict: false }),
                                              }),
                                            )
                                          })(),
                                        ),
                                        can_delete_any_message_group: Schema.optionalKey(
                                          (() => {
                                            const M0 = Schema.Unknown.annotate({
                                              description:
                                                'A [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to delete any message in the organization.\n\n**Changes**: New in Zulip 10.0 (feature level 281). Previously, this\npermission was limited to administrators only and was uneditable.\n',
                                            })
                                            const M1 = GroupSettingValueSchema
                                            const isAll = (
                                              input: unknown,
                                            ): input is typeof M0.Type & typeof M1.Type =>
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
                                                        (value) =>
                                                          typeof value === 'object' &&
                                                          value !== null &&
                                                          !Array.isArray(value),
                                                      )
                                                        ? Object.assign({}, ...values)
                                                        : values[0]
                                                      return isAll(merged)
                                                        ? Effect.succeed(merged)
                                                        : Effect.fail(
                                                            new SchemaIssue.InvalidValue(
                                                              undefined,
                                                              merged,
                                                            ),
                                                          )
                                                    }),
                                                  ),
                                                ),
                                                encode: SchemaGetter.passthrough({ strict: false }),
                                              }),
                                            )
                                          })(),
                                        ),
                                        can_delete_own_message_group: Schema.optionalKey(
                                          (() => {
                                            const M0 = Schema.Unknown.annotate({
                                              description:
                                                'A [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to delete messages that they have sent in the\norganization.\n\n**Changes**: New in Zulip 10.0 (feature level 291). Previously, this\npermission was controlled by the enum `delete_own_message_policy`. Values\nwere 1=Members, 2=Admins, 3=Full members, 4=Moderators, 5=Everyone.\n\nBefore Zulip 5.0 (feature level 101), the `allow_message_deleting` boolean\nsetting controlled this permission; `true` corresponded to `Everyone`, and\n`false` to `Admins`.\n',
                                            })
                                            const M1 = GroupSettingValueSchema
                                            const isAll = (
                                              input: unknown,
                                            ): input is typeof M0.Type & typeof M1.Type =>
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
                                                        (value) =>
                                                          typeof value === 'object' &&
                                                          value !== null &&
                                                          !Array.isArray(value),
                                                      )
                                                        ? Object.assign({}, ...values)
                                                        : values[0]
                                                      return isAll(merged)
                                                        ? Effect.succeed(merged)
                                                        : Effect.fail(
                                                            new SchemaIssue.InvalidValue(
                                                              undefined,
                                                              merged,
                                                            ),
                                                          )
                                                    }),
                                                  ),
                                                ),
                                                encode: SchemaGetter.passthrough({ strict: false }),
                                              }),
                                            )
                                          })(),
                                        ),
                                        can_set_delete_message_policy_group: Schema.optionalKey(
                                          (() => {
                                            const M0 = Schema.Unknown.annotate({
                                              description:
                                                'A [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to change per-channel `can_delete_any_message_group`\nand `can_delete_own_message_group` permission settings. Note that the user\nmust be a member of both this group and the `can_administer_channel_group`\nof the channel whose message delete settings they want to change.\n\nOrganization administrators can always change these settings of\nevery channel.\n\n**Changes**: New in Zulip 11.0 (feature level 407).\n',
                                            })
                                            const M1 = GroupSettingValueSchema
                                            const isAll = (
                                              input: unknown,
                                            ): input is typeof M0.Type & typeof M1.Type =>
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
                                                        (value) =>
                                                          typeof value === 'object' &&
                                                          value !== null &&
                                                          !Array.isArray(value),
                                                      )
                                                        ? Object.assign({}, ...values)
                                                        : values[0]
                                                      return isAll(merged)
                                                        ? Effect.succeed(merged)
                                                        : Effect.fail(
                                                            new SchemaIssue.InvalidValue(
                                                              undefined,
                                                              merged,
                                                            ),
                                                          )
                                                    }),
                                                  ),
                                                ),
                                                encode: SchemaGetter.passthrough({ strict: false }),
                                              }),
                                            )
                                          })(),
                                        ),
                                        can_set_topics_policy_group: Schema.optionalKey(
                                          (() => {
                                            const M0 = Schema.Unknown.annotate({
                                              description:
                                                'A [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to change per-channel `topics_policy` setting. Note that\nthe user must be a member of both this group and the `can_administer_channel_group`\nof the channel whose `topics_policy` they want to change.\n\nOrganization administrators can always change the `topics_policy` setting of\nevery channel.\n\n**Changes**: New in Zulip 11.0 (feature level 392).\n',
                                            })
                                            const M1 = GroupSettingValueSchema
                                            const isAll = (
                                              input: unknown,
                                            ): input is typeof M0.Type & typeof M1.Type =>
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
                                                        (value) =>
                                                          typeof value === 'object' &&
                                                          value !== null &&
                                                          !Array.isArray(value),
                                                      )
                                                        ? Object.assign({}, ...values)
                                                        : values[0]
                                                      return isAll(merged)
                                                        ? Effect.succeed(merged)
                                                        : Effect.fail(
                                                            new SchemaIssue.InvalidValue(
                                                              undefined,
                                                              merged,
                                                            ),
                                                          )
                                                    }),
                                                  ),
                                                ),
                                                encode: SchemaGetter.passthrough({ strict: false }),
                                              }),
                                            )
                                          })(),
                                        ),
                                        can_invite_users_group: Schema.optionalKey(
                                          (() => {
                                            const M0 = Schema.Unknown.annotate({
                                              description:
                                                'A [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to send email invitations for inviting other users\nto the organization.\n\n**Changes**: New in Zulip 10.0 (feature level 321). Previously, this\npermission was controlled by the enum `invite_to_realm_policy`. Values\nwere 1=Members, 2=Admins, 3=Full members, 4=Moderators, 6=Nobody.\n\nBefore Zulip 4.0 (feature level 50), the `invite_by_admins_only` boolean\nsetting controlled this permission; `true` corresponded to `Admins`, and\n`false` to `Members`.\n',
                                            })
                                            const M1 = GroupSettingValueSchema
                                            const isAll = (
                                              input: unknown,
                                            ): input is typeof M0.Type & typeof M1.Type =>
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
                                                        (value) =>
                                                          typeof value === 'object' &&
                                                          value !== null &&
                                                          !Array.isArray(value),
                                                      )
                                                        ? Object.assign({}, ...values)
                                                        : values[0]
                                                      return isAll(merged)
                                                        ? Effect.succeed(merged)
                                                        : Effect.fail(
                                                            new SchemaIssue.InvalidValue(
                                                              undefined,
                                                              merged,
                                                            ),
                                                          )
                                                    }),
                                                  ),
                                                ),
                                                encode: SchemaGetter.passthrough({ strict: false }),
                                              }),
                                            )
                                          })(),
                                        ),
                                        can_mention_many_users_group: Schema.optionalKey(
                                          (() => {
                                            const M0 = Schema.Unknown.annotate({
                                              description:
                                                'A [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to use wildcard mentions in large channels.\n\nAll users will receive a warning/reminder when using mentions in large\nchannels, even when permitted to do so.\n\n**Changes**: New in Zulip 10.0 (feature level 352). Previously, this\npermission was controlled by the enum `wildcard_mention_policy`.\n',
                                            })
                                            const M1 = GroupSettingValueSchema
                                            const isAll = (
                                              input: unknown,
                                            ): input is typeof M0.Type & typeof M1.Type =>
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
                                                        (value) =>
                                                          typeof value === 'object' &&
                                                          value !== null &&
                                                          !Array.isArray(value),
                                                      )
                                                        ? Object.assign({}, ...values)
                                                        : values[0]
                                                      return isAll(merged)
                                                        ? Effect.succeed(merged)
                                                        : Effect.fail(
                                                            new SchemaIssue.InvalidValue(
                                                              undefined,
                                                              merged,
                                                            ),
                                                          )
                                                    }),
                                                  ),
                                                ),
                                                encode: SchemaGetter.passthrough({ strict: false }),
                                              }),
                                            )
                                          })(),
                                        ),
                                        can_move_messages_between_channels_group:
                                          Schema.optionalKey(
                                            (() => {
                                              const M0 = Schema.Unknown.annotate({
                                                description:
                                                  'A [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to move messages from one channel to another\nin the organization.\n\n**Changes**: New in Zulip 10.0 (feature level 310). Previously, this\npermission was controlled by the enum `move_messages_between_streams_policy`.\nValues were 1=Members, 2=Admins, 3=Full members, 4=Moderators, 6=Nobody.\n\nIn Zulip 7.0 (feature level 159), `Nobody` was added as an option to\n`move_messages_between_streams_policy` enum.\n',
                                              })
                                              const M1 = GroupSettingValueSchema
                                              const isAll = (
                                                input: unknown,
                                              ): input is typeof M0.Type & typeof M1.Type =>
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
                                                          (value) =>
                                                            typeof value === 'object' &&
                                                            value !== null &&
                                                            !Array.isArray(value),
                                                        )
                                                          ? Object.assign({}, ...values)
                                                          : values[0]
                                                        return isAll(merged)
                                                          ? Effect.succeed(merged)
                                                          : Effect.fail(
                                                              new SchemaIssue.InvalidValue(
                                                                undefined,
                                                                merged,
                                                              ),
                                                            )
                                                      }),
                                                    ),
                                                  ),
                                                  encode: SchemaGetter.passthrough({
                                                    strict: false,
                                                  }),
                                                }),
                                              )
                                            })(),
                                          ),
                                        can_move_messages_between_topics_group: Schema.optionalKey(
                                          (() => {
                                            const M0 = Schema.Unknown.annotate({
                                              description:
                                                'A [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to move messages from one topic to another\nwithin a channel in the organization.\n\n**Changes**: New in Zulip 10.0 (feature level 316). Previously, this\npermission was controlled by the enum `edit_topic_policy`. Values were\n1=Members, 2=Admins, 3=Full members, 4=Moderators, 5=Everyone, 6=Nobody.\n\nIn Zulip 7.0 (feature level 159), `Nobody` was added as an option to\n`edit_topic_policy` enum.\n',
                                            })
                                            const M1 = GroupSettingValueSchema
                                            const isAll = (
                                              input: unknown,
                                            ): input is typeof M0.Type & typeof M1.Type =>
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
                                                        (value) =>
                                                          typeof value === 'object' &&
                                                          value !== null &&
                                                          !Array.isArray(value),
                                                      )
                                                        ? Object.assign({}, ...values)
                                                        : values[0]
                                                      return isAll(merged)
                                                        ? Effect.succeed(merged)
                                                        : Effect.fail(
                                                            new SchemaIssue.InvalidValue(
                                                              undefined,
                                                              merged,
                                                            ),
                                                          )
                                                    }),
                                                  ),
                                                ),
                                                encode: SchemaGetter.passthrough({ strict: false }),
                                              }),
                                            )
                                          })(),
                                        ),
                                        can_resolve_topics_group: Schema.optionalKey(
                                          (() => {
                                            const M0 = Schema.Unknown.annotate({
                                              description:
                                                'A [group-setting value](/api/group-setting-values) defining\nthe set of users who have permission to [resolve topics](/help/resolve-a-topic)\nin the organization.\n\n**Changes**: New in Zulip 10.0 (feature level 367). Previously, permission to\nresolve topics was controlled by the more general\ncan_move_messages_between_topics_group permission for moving messages.\n',
                                            })
                                            const M1 = GroupSettingValueSchema
                                            const isAll = (
                                              input: unknown,
                                            ): input is typeof M0.Type & typeof M1.Type =>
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
                                                        (value) =>
                                                          typeof value === 'object' &&
                                                          value !== null &&
                                                          !Array.isArray(value),
                                                      )
                                                        ? Object.assign({}, ...values)
                                                        : values[0]
                                                      return isAll(merged)
                                                        ? Effect.succeed(merged)
                                                        : Effect.fail(
                                                            new SchemaIssue.InvalidValue(
                                                              undefined,
                                                              merged,
                                                            ),
                                                          )
                                                    }),
                                                  ),
                                                ),
                                                encode: SchemaGetter.passthrough({ strict: false }),
                                              }),
                                            )
                                          })(),
                                        ),
                                        can_manage_all_groups: Schema.optionalKey(
                                          (() => {
                                            const M0 = GroupSettingValueSchema
                                            const M1 = Schema.Unknown.annotate({
                                              description:
                                                'A [group-setting value](/api/group-setting-values)\ndefining the set of users who have permission to\nadminister all existing groups in this organization.\n\n**Changes**: Prior to Zulip 10.0 (feature level 305), only users who\nwere a member of the group or had the moderator role or above could\nexercise the permission on a given group.\n\nNew in Zulip 10.0 (feature level 299). Previously the\n`user_group_edit_policy` field controlled the permission\nto manage user groups. Valid values were as follows:\n\n- 1 = All members can create and edit user groups\n- 2 = Only organization administrators can create and edit\n  user groups\n- 3 = Only [full members][calc-full-member] can create and\n  edit user groups.\n- 4 = Only organization administrators and moderators can\n  create and edit user groups.\n\n[calc-full-member]: /api/roles-and-permissions#determining-if-a-user-is-a-full-member\n',
                                            })
                                            const isAll = (
                                              input: unknown,
                                            ): input is typeof M0.Type & typeof M1.Type =>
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
                                                        (value) =>
                                                          typeof value === 'object' &&
                                                          value !== null &&
                                                          !Array.isArray(value),
                                                      )
                                                        ? Object.assign({}, ...values)
                                                        : values[0]
                                                      return isAll(merged)
                                                        ? Effect.succeed(merged)
                                                        : Effect.fail(
                                                            new SchemaIssue.InvalidValue(
                                                              undefined,
                                                              merged,
                                                            ),
                                                          )
                                                    }),
                                                  ),
                                                ),
                                                encode: SchemaGetter.passthrough({ strict: false }),
                                              }),
                                            )
                                          })(),
                                        ),
                                        can_manage_billing_group: Schema.optionalKey(
                                          (() => {
                                            const M0 = Schema.Unknown.annotate({
                                              description:
                                                'A [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to manage plans and billing in the organization.\n\n**Changes**: New in Zulip 10.0 (feature level 363). Previously, only owners\nand users with `is_billing_admin` property set to `true` were allowed to\nmanage plans and billing.\n',
                                            })
                                            const M1 = GroupSettingValueSchema
                                            const isAll = (
                                              input: unknown,
                                            ): input is typeof M0.Type & typeof M1.Type =>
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
                                                        (value) =>
                                                          typeof value === 'object' &&
                                                          value !== null &&
                                                          !Array.isArray(value),
                                                      )
                                                        ? Object.assign({}, ...values)
                                                        : values[0]
                                                      return isAll(merged)
                                                        ? Effect.succeed(merged)
                                                        : Effect.fail(
                                                            new SchemaIssue.InvalidValue(
                                                              undefined,
                                                              merged,
                                                            ),
                                                          )
                                                    }),
                                                  ),
                                                ),
                                                encode: SchemaGetter.passthrough({ strict: false }),
                                              }),
                                            )
                                          })(),
                                        ),
                                        can_summarize_topics_group: Schema.optionalKey(
                                          (() => {
                                            const M0 = GroupSettingValueSchema
                                            const M1 = Schema.Unknown.annotate({
                                              description:
                                                'A [group-setting value](/api/group-setting-values) defining the\nset of users who are allowed to use AI summarization.\n\n**Changes**: New in Zulip 10.0 (feature level 350).\n',
                                            })
                                            const isAll = (
                                              input: unknown,
                                            ): input is typeof M0.Type & typeof M1.Type =>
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
                                                        (value) =>
                                                          typeof value === 'object' &&
                                                          value !== null &&
                                                          !Array.isArray(value),
                                                      )
                                                        ? Object.assign({}, ...values)
                                                        : values[0]
                                                      return isAll(merged)
                                                        ? Effect.succeed(merged)
                                                        : Effect.fail(
                                                            new SchemaIssue.InvalidValue(
                                                              undefined,
                                                              merged,
                                                            ),
                                                          )
                                                    }),
                                                  ),
                                                ),
                                                encode: SchemaGetter.passthrough({ strict: false }),
                                              }),
                                            )
                                          })(),
                                        ),
                                        create_multiuse_invite_group: Schema.optionalKey(
                                          (() => {
                                            const M0 = GroupSettingValueSchema
                                            const M1 = Schema.Unknown.annotate({
                                              description:
                                                'A [group-setting value](/api/group-setting-values) defining the\nset of users who are allowed to create [reusable invitation\nlinks](/help/invite-new-users#create-a-reusable-invitation-link)\nto the organization.\n\n**Changes**: Prior to Zulip 10.0 (feature level 314), this value used\nto be of type integer and did not accept anonymous user groups.\n\nNew in Zulip 8.0 (feature level 209).\n',
                                            })
                                            const isAll = (
                                              input: unknown,
                                            ): input is typeof M0.Type & typeof M1.Type =>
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
                                                        (value) =>
                                                          typeof value === 'object' &&
                                                          value !== null &&
                                                          !Array.isArray(value),
                                                      )
                                                        ? Object.assign({}, ...values)
                                                        : values[0]
                                                      return isAll(merged)
                                                        ? Effect.succeed(merged)
                                                        : Effect.fail(
                                                            new SchemaIssue.InvalidValue(
                                                              undefined,
                                                              merged,
                                                            ),
                                                          )
                                                    }),
                                                  ),
                                                ),
                                                encode: SchemaGetter.passthrough({ strict: false }),
                                              }),
                                            )
                                          })(),
                                        ),
                                        default_avatar_source: Schema.optionalKey(
                                          Schema.String.annotate({
                                            description:
                                              'The avatar data source type for new users.\n\n- "G" = Hosted by Gravatar\n- "J" = Generated using Jdenticon\n\nNote that "U" is not a supported value here, since there is\nno such thing as a "default" user-uploaded avatar.\n\n**Changes**: New in Zulip 12.0 (feature level 456).\n',
                                          }),
                                        ),
                                        default_code_block_language: Schema.optionalKey(
                                          Schema.String.annotate({
                                            description:
                                              'The default pygments language code to be used for code blocks in this\norganization. If an empty string, no default has been set.\n\n**Changes**: Prior to Zulip 8.0 (feature level 195), a server bug meant\nthat both `null` and an empty string could represent that no default was\nset for this realm setting in the [`POST /register`](/api/register-queue)\nresponse. The documentation for both that endpoint and this event\nincorrectly stated that the only representation for no default language\nwas `null`. This event in fact uses the empty string to indicate that no\ndefault has been set in all server versions.\n',
                                          }),
                                        ),
                                        default_language: Schema.optionalKey(
                                          Schema.String.annotate({
                                            description:
                                              'The default language for the organization.\n',
                                          }),
                                        ),
                                        description: Schema.optionalKey(
                                          Schema.String.annotate({
                                            description:
                                              'The description of the organization, used on login and registration pages.\n',
                                          }),
                                        ),
                                        digest_emails_enabled: Schema.optionalKey(
                                          Schema.Boolean.annotate({
                                            description:
                                              'Whether the organization has enabled [weekly digest emails](/help/digest-emails).\n',
                                          }),
                                        ),
                                        digest_weekday: Schema.optionalKey(
                                          Schema.Number.check(Schema.isInt()).annotate({
                                            description:
                                              'The day of the week when the organization will send\nits weekly digest email to inactive users.\n',
                                          }),
                                        ),
                                        direct_message_initiator_group: Schema.optionalKey(
                                          (() => {
                                            const M0 = Schema.Unknown.annotate({
                                              description:
                                                'A [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to start a new direct message conversation\ninvolving other non-bot users. Users who are outside this group and attempt\nto send the first direct message to a given collection of recipient users\nwill receive an error, unless all other recipients are bots or the sender.\n\n**Changes**: New in Zulip 9.0 (feature level 270).\n\nPreviously, access to send direct messages was controlled by the\n`private_message_policy` realm setting, which supported values of\n1 (enabled) and 2 (disabled).\n',
                                            })
                                            const M1 = GroupSettingValueSchema
                                            const isAll = (
                                              input: unknown,
                                            ): input is typeof M0.Type & typeof M1.Type =>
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
                                                        (value) =>
                                                          typeof value === 'object' &&
                                                          value !== null &&
                                                          !Array.isArray(value),
                                                      )
                                                        ? Object.assign({}, ...values)
                                                        : values[0]
                                                      return isAll(merged)
                                                        ? Effect.succeed(merged)
                                                        : Effect.fail(
                                                            new SchemaIssue.InvalidValue(
                                                              undefined,
                                                              merged,
                                                            ),
                                                          )
                                                    }),
                                                  ),
                                                ),
                                                encode: SchemaGetter.passthrough({ strict: false }),
                                              }),
                                            )
                                          })(),
                                        ),
                                        direct_message_permission_group: Schema.optionalKey(
                                          (() => {
                                            const M0 = Schema.Unknown.annotate({
                                              description:
                                                'A [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to fully use direct messages. Users outside\nthis group can only send direct messages to conversations where all the\nrecipients are in this group, are bots, or are the sender, ensuring that\nevery direct message conversation will be visible to at least one user in\nthis group.\n\n**Changes**: New in Zulip 9.0 (feature level 270).\n\nPreviously, access to send direct messages was controlled by the\n`private_message_policy` realm setting, which supported values of\n1 (enabled) and 2 (disabled).\n',
                                            })
                                            const M1 = GroupSettingValueSchema
                                            const isAll = (
                                              input: unknown,
                                            ): input is typeof M0.Type & typeof M1.Type =>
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
                                                        (value) =>
                                                          typeof value === 'object' &&
                                                          value !== null &&
                                                          !Array.isArray(value),
                                                      )
                                                        ? Object.assign({}, ...values)
                                                        : values[0]
                                                      return isAll(merged)
                                                        ? Effect.succeed(merged)
                                                        : Effect.fail(
                                                            new SchemaIssue.InvalidValue(
                                                              undefined,
                                                              merged,
                                                            ),
                                                          )
                                                    }),
                                                  ),
                                                ),
                                                encode: SchemaGetter.passthrough({ strict: false }),
                                              }),
                                            )
                                          })(),
                                        ),
                                        disallow_disposable_email_addresses: Schema.optionalKey(
                                          Schema.Boolean.annotate({
                                            description:
                                              'Whether the organization disallows disposable email\naddresses.\n',
                                          }),
                                        ),
                                        email_changes_disabled: Schema.optionalKey(
                                          Schema.Boolean.annotate({
                                            description:
                                              'Whether users are allowed to change their own email address in this\norganization. This is typically disabled for organizations that\nsynchronize accounts from LDAP or a similar corporate database.\n',
                                          }),
                                        ),
                                        enable_read_receipts: Schema.optionalKey(
                                          Schema.Boolean.annotate({
                                            description:
                                              "Whether read receipts is enabled in the organization or not.\n\nIf disabled, read receipt data will be unavailable to clients, regardless\nof individual users' personal read receipt settings. See also the\n`send_read_receipts` setting within `realm_user_settings_defaults`.\n\n**Changes**: New in Zulip 6.0 (feature level 137).\n",
                                          }),
                                        ),
                                        emails_restricted_to_domains: Schema.optionalKey(
                                          Schema.Boolean.annotate({
                                            description:
                                              'Whether [new users joining](/help/restrict-account-creation#configuring-email-domain-restrictions)\nthis organization are required to have an email\naddress in one of the `realm_domains` configured for the organization.\n',
                                          }),
                                        ),
                                        enable_guest_user_dm_warning: Schema.optionalKey(
                                          Schema.Boolean.annotate({
                                            description:
                                              'Whether clients should show a warning when a user is composing\na DM to a guest user in this organization.\n\n**Changes**: New in Zulip 10.0 (feature level 348).\n',
                                          }),
                                        ),
                                        enable_guest_user_indicator: Schema.optionalKey(
                                          Schema.Boolean.annotate({
                                            description:
                                              'Whether clients should display "(guest)" after the names of\nguest users to prominently highlight their status.\n\n**Changes**: New in Zulip 8.0 (feature level 216).\n',
                                          }),
                                        ),
                                        enable_spectator_access: Schema.optionalKey(
                                          Schema.Boolean.annotate({
                                            description:
                                              'Whether web-public channels are enabled in this organization.\n\nCan only be enabled if the `WEB_PUBLIC_STREAMS_ENABLED`\n[server setting][server-settings] is enabled on the Zulip\nserver. See also the `can_create_web_public_channel_group`\nrealm setting.\n\n[server-settings]: https://zulip.readthedocs.io/en/stable/production/settings.html\n\n**Changes**: New in Zulip 5.0 (feature level 109).\n',
                                          }),
                                        ),
                                        gif_rating_policy: Schema.optionalKey(
                                          Schema.Number.check(Schema.isInt()).annotate({
                                            description:
                                              'Maximum rating of the GIFs that will be retrieved by the\nGIPHY and Tenor integrations in this organization.\n\n**Changes**: Before Zulip 12.0 (feature level 453),\nthis was called `giphy_rating`.\n\nBefore Zulip 12.0 (feature level 442), this was only used\nfor the Giphy integration.\n\nNew in Zulip 4.0 (feature level 55).\n',
                                          }),
                                        ),
                                        icon_source: Schema.optionalKey(
                                          Schema.String.annotate({
                                            description:
                                              'String indicating whether the organization\'s\n[profile icon](/help/create-your-organization-profile) was uploaded\nby a user or is the default. Useful for UI allowing editing the organization\'s icon.\n\n- "G" means generated by Gravatar (the default).\n- "U" means uploaded by an organization administrator.\n',
                                          }),
                                        ),
                                        icon_url: Schema.optionalKey(
                                          Schema.String.annotate({
                                            description:
                                              "The URL of the organization's [profile icon](/help/create-your-organization-profile).\n",
                                          }),
                                        ),
                                        media_preview_size: Schema.optionalKey(
                                          Schema.Literals([100, 150, 200]).annotate({
                                            description:
                                              "The organization's policy for the size of image and video\nthumbnails in messages, expressed as a percentage of the\ndefault height. Currently, only certain values are permitted.\n\n- `100`: 100% height (the default).\n- `150`: 150% height.\n- `200`: 200% height.\n\n**Changes**: New in Zulip 12.0 (feature level 469).\n",
                                          }),
                                        ),
                                        inline_image_preview: Schema.optionalKey(
                                          Schema.Boolean.annotate({
                                            description:
                                              'Whether this organization has been configured to enable\n[previews of linked images](/help/image-video-and-website-previews).\n',
                                          }),
                                        ),
                                        inline_url_embed_preview: Schema.optionalKey(
                                          Schema.Boolean.annotate({
                                            description:
                                              'Whether this organization has been configured to enable\n[previews of linked websites](/help/image-video-and-website-previews).\n',
                                          }),
                                        ),
                                        invite_required: Schema.optionalKey(
                                          Schema.Boolean.annotate({
                                            description:
                                              'Whether an invitation is required to join this organization.\n',
                                          }),
                                        ),
                                        jitsi_server_url: Schema.optionalKey(
                                          Schema.NullOr(Schema.String).annotate({
                                            description:
                                              "The URL of the custom Jitsi Meet server configured in this organization's\nsettings.\n\n`null`, the default, means that the organization is using the server-level\nconfiguration, `server_jitsi_server_url`.\n\n**Changes**: New in Zulip 8.0 (feature level 212). Previously, this was only\navailable as a server-level configuration, and required a server restart to\nchange.\n",
                                          }),
                                        ),
                                        logo_source: Schema.optionalKey(
                                          Schema.String.annotate({
                                            description:
                                              'String indicating whether the organization\'s\n[profile wide logo](/help/create-your-organization-profile) was uploaded\nby a user or is the default. Useful for UI allowing editing the\norganization\'s wide logo.\n\n- "D" means the logo is the default Zulip logo.\n- "U" means uploaded by an organization administrator.\n',
                                          }),
                                        ),
                                        logo_url: Schema.optionalKey(
                                          Schema.String.annotate({
                                            description:
                                              "The URL of the organization's wide logo configured in the\n[organization profile](/help/create-your-organization-profile).\n",
                                          }),
                                        ),
                                        topics_policy: Schema.optionalKey(
                                          Schema.Literals([
                                            'allow_empty_topic',
                                            'disable_empty_topic',
                                          ]).annotate({
                                            description:
                                              'The organization\'s default policy for sending channel messages to the\n[empty "general chat" topic](/help/general-chat-topic).\n\n- `"allow_empty_topic"`: Channel messages can be sent to the empty topic.\n- `"disable_empty_topic"`: Channel messages cannot be sent to the empty topic.\n\n**Changes**: New in Zulip 11.0 (feature level 392). Previously, this was\ncontrolled by the boolean realm `mandatory_topics` setting, which is now\ndeprecated.\n',
                                          }),
                                        ),
                                        mandatory_topics: Schema.optionalKey(
                                          Schema.Boolean.annotate({
                                            description:
                                              'Whether [topics are required](/help/require-topics) for messages in this\norganization.\n\n**Changes**: Deprecated in Zulip 11.0 (feature level 392). This is now\ncontrolled by the realm `topics_policy` setting.\n',
                                            jsonSchemaDeprecated: true,
                                          }),
                                        ),
                                        max_file_upload_size_mib: Schema.optionalKey(
                                          Schema.Number.check(Schema.isInt()).annotate({
                                            description:
                                              'The new maximum file size that can be uploaded to this Zulip organization.\n\n**Changes**: New in Zulip 10.0 (feature level 306). Previously, this field of\nthe core state did not support being updated via the events system, as it was\ntypically hardcoded for a given Zulip installation.\n',
                                          }),
                                        ),
                                        message_content_allowed_in_email_notifications:
                                          Schema.optionalKey(
                                            Schema.Boolean.annotate({
                                              description:
                                                'Whether notification emails in this organization are allowed to\ncontain Zulip the message content, or simply indicate that a new\nmessage was sent.\n',
                                            }),
                                          ),
                                        message_content_delete_limit_seconds: Schema.optionalKey(
                                          Schema.NullOr(
                                            Schema.Number.check(Schema.isInt()),
                                          ).annotate({
                                            description:
                                              "Messages sent more than this many seconds ago cannot be deleted\nwith this organization's\n[message deletion policy](/help/restrict-message-editing-and-deletion).\n\nWill not be 0. A `null` value means no limit: messages can be deleted\nregardless of how long ago they were sent.\n\n**Changes**: No limit was represented using the\nspecial value `0` before Zulip 5.0 (feature level 100).\n",
                                          }),
                                        ),
                                        message_content_edit_limit_seconds: Schema.optionalKey(
                                          Schema.NullOr(
                                            Schema.Number.check(Schema.isInt()),
                                          ).annotate({
                                            description:
                                              "Messages sent more than this many seconds ago cannot be edited\nwith this organization's\n[message edit policy](/help/restrict-message-editing-and-deletion).\n\nWill not be `0`. A `null` value means no limit, so messages can be edited\nregardless of how long ago they were sent.\n\nSee [`PATCH /messages/{message_id}`](/api/update-message) for details and\nhistory of how message editing permissions work.\n\n**Changes**: Before Zulip 6.0 (feature level 138), no limit was\nrepresented using the special value `0`.\n",
                                          }),
                                        ),
                                        message_edit_history_visibility_policy: Schema.optionalKey(
                                          Schema.String.annotate({
                                            description:
                                              'Which type of message edit history is configured to allow users to\naccess [message edit history](/help/view-a-messages-edit-history).\n\n- "all" = All edit history is visible.\n- "moves" = Only moves are visible.\n- "none" = No edit history is visible.\n\n**Changes**: New in Zulip 10.0 (feature level 358), replacing the previous\n`allow_edit_history` boolean setting; `true` corresponds to `all`,\nand `false` to `none`.\n',
                                          }),
                                        ),
                                        moderation_request_channel_id: Schema.optionalKey(
                                          Schema.Number.check(Schema.isInt()).annotate({
                                            description:
                                              'The ID of the private channel to which messages flagged by users for\nmoderation are sent. Moderators can use this channel to review and\nact on reported content.\n\nWill be `-1` if moderation requests are disabled.\n\nClients should check whether moderation requests are disabled to\ndetermine whether to present a "report message" feature in their UI\nwithin a given organization.\n\n**Changes**: New in Zulip 10.0 (feature level 331). Previously,\nno "report message" features existed in Zulip.\n',
                                          }),
                                        ),
                                        move_messages_within_stream_limit_seconds:
                                          Schema.optionalKey(
                                            Schema.NullOr(
                                              Schema.Number.check(Schema.isInt()),
                                            ).annotate({
                                              description:
                                                "Messages sent more than this many seconds ago cannot be moved within a\nchannel to another topic by users who have permission to do so based on this\norganization's [topic edit policy](/help/restrict-moving-messages). This\nsetting does not affect moderators and administrators.\n\nWill not be `0`. A `null` value means no limit, so message topics can be\nedited regardless of how long ago they were sent.\n\nSee [`PATCH /messages/{message_id}`](/api/update-message) for details and\nhistory of how message editing permissions work.\n\n**Changes**: New in Zulip 7.0 (feature level 162). Previously, this time\nlimit was always 72 hours for users who were not administrators or\nmoderators.\n",
                                            }),
                                          ),
                                        move_messages_between_streams_limit_seconds:
                                          Schema.optionalKey(
                                            Schema.NullOr(
                                              Schema.Number.check(Schema.isInt()),
                                            ).annotate({
                                              description:
                                                "Messages sent more than this many seconds ago cannot be moved between\nchannels by users who have permission to do so based on this organization's\n[message move policy](/help/restrict-moving-messages). This setting does\nnot affect moderators and administrators.\n\nWill not be `0`. A `null` value means no limit, so messages can be moved\nregardless of how long ago they were sent.\n\nSee [`PATCH /messages/{message_id}`](/api/update-message) for details and\nhistory of how message editing permissions work.\n\n**Changes**: New in Zulip 7.0 (feature level 162). Previously, there was\nno time limit for moving messages between channels for users with permission\nto do so.\n",
                                            }),
                                          ),
                                        name: Schema.optionalKey(
                                          Schema.String.annotate({
                                            description:
                                              'The name of the organization, used in login pages etc.\n',
                                          }),
                                        ),
                                        name_changes_disabled: Schema.optionalKey(
                                          Schema.Boolean.annotate({
                                            description:
                                              'Indicates whether users are\n[allowed to change](/help/restrict-name-and-email-changes) their name\nvia the Zulip UI in this organization. Typically disabled\nin organizations syncing this type of account information from\nan external user database like LDAP.\n',
                                          }),
                                        ),
                                        night_logo_source: Schema.optionalKey(
                                          Schema.String.annotate({
                                            description:
                                              'String indicating whether the organization\'s dark theme\n[profile wide logo](/help/create-your-organization-profile) was uploaded\nby a user or is the default. Useful for UI allowing editing the\norganization\'s wide logo.\n\n- "D" means the logo is the default Zulip logo.\n- "U" means uploaded by an organization administrator.\n',
                                          }),
                                        ),
                                        night_logo_url: Schema.optionalKey(
                                          Schema.String.annotate({
                                            description:
                                              "The URL of the organization's dark theme wide-format logo configured in the\n[organization profile](/help/create-your-organization-profile).\n",
                                          }),
                                        ),
                                        new_stream_announcements_stream_id: Schema.optionalKey(
                                          Schema.Number.check(Schema.isInt()).annotate({
                                            description:
                                              'The ID of the channel to which automated messages announcing the\n[creation of new channels][new-channel-announce] are sent.\n\nWill be `-1` if such automated messages are disabled.\n\nSince these automated messages are sent by the server, this field is\nprimarily relevant to clients containing UI for changing it.\n\n[new-channel-announce]: /help/configure-automated-notices#new-channel-announcements\n\n**Changes**: In Zulip 9.0 (feature level 241), renamed `notifications_stream_id`\nto `new_stream_announcements_stream_id`.\n',
                                          }),
                                        ),
                                        org_type: Schema.optionalKey(
                                          Schema.Number.check(Schema.isInt()).annotate({
                                            description:
                                              'The [organization type](/help/organization-type)\nfor the realm.\n\n- 0 = Unspecified\n- 10 = Business\n- 20 = Open-source project\n- 30 = Education (non-profit)\n- 35 = Education (for-profit)\n- 40 = Research\n- 50 = Event or conference\n- 60 = Non-profit (registered)\n- 70 = Government\n- 80 = Political group\n- 90 = Community\n- 100 = Personal\n- 1000 = Other\n\n**Changes**: New in Zulip 6.0 (feature level 128).\n',
                                          }),
                                        ),
                                        plan_type: Schema.optionalKey(
                                          Schema.Number.check(Schema.isInt()).annotate({
                                            description:
                                              'The plan type of the organization.\n\n- 1 = Self-hosted organization (SELF_HOSTED)\n- 2 = Zulip Cloud free plan (LIMITED)\n- 3 = Zulip Cloud Standard plan (STANDARD)\n- 4 = Zulip Cloud Standard plan, sponsored for free (STANDARD_FREE)\n',
                                          }),
                                        ),
                                        presence_disabled: Schema.optionalKey(
                                          Schema.Boolean.annotate({
                                            description:
                                              'Whether online presence of other users is shown in this\norganization.\n',
                                          }),
                                        ),
                                        push_notifications_enabled: Schema.optionalKey(
                                          Schema.Boolean.annotate({
                                            description:
                                              'Whether push notifications are enabled for this organization. Typically\n`true` for Zulip Cloud and self-hosted realms that have a valid\nregistration for the [Mobile push notifications\nservice](https://zulip.readthedocs.io/en/latest/production/mobile-push-notifications.html),\nand `false` for self-hosted servers that do not.\n\n**Changes**: New in Zulip 8.0 (feature level 231).\nPreviously, this value was never updated via events.\n',
                                          }),
                                        ),
                                        push_notifications_enabled_end_timestamp:
                                          Schema.optionalKey(
                                            Schema.NullOr(
                                              Schema.Number.check(Schema.isInt()),
                                            ).annotate({
                                              description:
                                                "If the server expects the realm's push notifications access to end at a\ndefinite time in the future, the time at which this is expected to happen.\nMobile clients should use this field to display warnings to users when the\nindicated timestamp is near.\n\n**Changes**: New in Zulip 8.0 (feature level 231).\n",
                                            }),
                                          ),
                                        rendered_description: Schema.optionalKey(
                                          Schema.String.annotate({
                                            description:
                                              "Note: Only present if the changed property was `description`.\n\nThe organization description rendered as HTML, intended to\nbe used when displaying the organization description in a UI.\n\nOne should use the standard Zulip rendered_markdown CSS when\ndisplaying this content so that emoji, LaTeX, and other syntax\nwork correctly. And any client-side security logic for\nuser-generated message content should be applied when displaying\nthis HTML as though it were the body of a Zulip message.\n\n**Changes**: New in Zulip 12.0 (feature level 464). Previously\nin feature levels 462-463, an `update` event had been sent\nwhen updating the realm's `description`.\n",
                                          }),
                                        ),
                                        require_e2ee_push_notifications: Schema.optionalKey(
                                          Schema.Boolean.annotate({
                                            description:
                                              'Whether this realm is configured to disallow sending mobile\npush notifications through the legacy mobile push\nnotifications APIs. The new API uses end-to-end encryption\nto protect message content and metadata from being\naccessible to the push bouncer service, APNs, and FCM.\nClients that support the new E2EE API will use it\nautomatically regardless of this setting.\n\nIf `true`, legacy mobile push notifications will not be\nsent. Only updated version of clients (which support E2EE\npush notifications) will receive push notifications.\n\n**Changes**: In Zulip 12.1 (feature levels 500-501, and 504+), this\nsetting now completely disables legacy push notifications\nrather than sending them with redacted content.\n\nNew in Zulip 11.0 (feature level 409). Previously,\nthis behavior was available only via the\n`PUSH_NOTIFICATION_REDACT_CONTENT` global server setting.\n',
                                          }),
                                        ),
                                        require_unique_names: Schema.optionalKey(
                                          Schema.Boolean.annotate({
                                            description:
                                              'Indicates whether the organization is configured to require users to have\nunique full names. If true, the server will reject attempts to create a\nnew user, or change the name of an existing user, where doing so would\nlead to two users whose names are identical modulo case and unicode\nnormalization.\n\n**Changes**: New in Zulip 9.0 (feature level 246). Previously, the Zulip\nserver could not be configured to enforce unique names.\n',
                                          }),
                                        ),
                                        send_channel_events_messages: Schema.optionalKey(
                                          Schema.Boolean.annotate({
                                            description:
                                              'Indicates whether channel event messages are sent in this organization.\n\n**Changes**: New in Zulip 12.0 (feature level 434). Previously,\nchannel events were sent unconditionally.\n',
                                          }),
                                        ),
                                        send_welcome_emails: Schema.optionalKey(
                                          Schema.Boolean.annotate({
                                            description:
                                              'Whether or not this organization is configured to send the standard Zulip\n[welcome emails](/help/disable-welcome-emails) to new users joining the organization.\n',
                                          }),
                                        ),
                                        signup_announcements_stream_id: Schema.optionalKey(
                                          Schema.Number.check(Schema.isInt()).annotate({
                                            description:
                                              'The ID of the channel to which automated messages announcing\nthat [new users have joined the organization][new-user-announce] are sent.\n\nWill be `-1` if such automated messages are disabled.\n\nSince these automated messages are sent by the server, this field is\nprimarily relevant to clients containing UI for changing it.\n\n[new-user-announce]: /help/configure-automated-notices#new-user-announcements\n\n**Changes**: In Zulip 9.0 (feature level 241), renamed\n`signup_notifications_stream_id` to `signup_announcements_stream_id`.\n',
                                          }),
                                        ),
                                        upload_quota_mib: Schema.optionalKey(
                                          Schema.NullOr(
                                            Schema.Number.check(Schema.isInt()),
                                          ).annotate({
                                            description:
                                              'The new upload quota for the Zulip organization.\n\nIf `null`, there is no limit.\n\n**Changes**: New in Zulip 10.0 (feature level 306). Previously,\nthis was present changed via an `upload_quota` field in `extra_data` property\nof [realm/update](#realm-update) event format for `plan_type` events.\n',
                                          }),
                                        ),
                                        video_chat_provider: Schema.optionalKey(
                                          Schema.Number.check(Schema.isInt()).annotate({
                                            description:
                                              'The configured [video call provider](/help/configure-call-provider) for the\norganization.\n\n- 0 = None\n- 1 = Jitsi Meet\n- 3 = Zoom (User OAuth integration)\n- 4 = BigBlueButton\n- 5 = Zoom (Server to Server OAuth integration)\n- 6 = Constructor Groups\n- 7 = Nextcloud Talk\n- 8 = Webex (User OAuth integration)\n- 9 = Google Meet (User OAuth integration)\n\nNote that only one of the [Zoom integrations][zoom-video-calls] can\nbe configured on a Zulip server.\n\nOnly the configured video call provider will successfully create calls\neven if other [call integrations][video-calls-production] are configured\non the server.\n\n**Changes**: In Zulip 13.0 (feature level 514),\nadded the Google Meet option.\n\nIn Zulip 12.0 (feature level 493),\nadded the Webex OAuth option.\n\nIn Zulip 12.0 (feature level 465), added the\nNextcloud Talk option.\n\nIn Zulip 12.0 (feature level 460), added the\nConstructor Groups option.\n\nIn Zulip 10.0 (feature level 353), added the Zoom Server\nto Server OAuth option.\n\nIn Zulip 3.0 (feature level 1), added the None option\nto disable video call UI.\n\n[zoom-video-calls]: https://zulip.readthedocs.io/en/latest/production/video-calls.html#zoom\n[video-calls-production]: https://zulip.readthedocs.io/en/latest/production/video-calls.html\n',
                                          }),
                                        ),
                                        waiting_period_threshold: Schema.optionalKey(
                                          Schema.Number.check(Schema.isInt()).annotate({
                                            description:
                                              'Members whose accounts have been created at least this many days ago\nwill be treated as [full members][calc-full-member]\nfor the purpose of settings that restrict access to new members.\n\n[calc-full-member]: /api/roles-and-permissions#determining-if-a-user-is-a-full-member\n',
                                          }),
                                        ),
                                        want_advertise_in_communities_directory: Schema.optionalKey(
                                          Schema.Boolean.annotate({
                                            description:
                                              'Whether the organization has given permission to be advertised in the\nZulip [communities directory](/help/communities-directory).\n\n**Changes**: New in Zulip 6.0 (feature level 129).\n',
                                          }),
                                        ),
                                        welcome_message_custom_text: Schema.optionalKey(
                                          Schema.String.annotate({
                                            description:
                                              "This organization's configured custom message for Welcome Bot\nto send to new user accounts, in Zulip Markdown format.\n\nMaximum length is 8000 Unicode code points.\n\n**Changes**: New in Zulip 11.0 (feature level 416).\n",
                                          }),
                                        ),
                                        workplace_users_group: Schema.optionalKey(
                                          (() => {
                                            const M0 = Schema.Unknown.annotate({
                                              description:
                                                'A [group-setting value](/api/group-setting-values) defining the set of\nusers who will be considered as workplace users for billing.\n\n**Changes**: New in Zulip 12.0 (feature level 477).\n',
                                            })
                                            const M1 = GroupSettingValueSchema
                                            const isAll = (
                                              input: unknown,
                                            ): input is typeof M0.Type & typeof M1.Type =>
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
                                                        (value) =>
                                                          typeof value === 'object' &&
                                                          value !== null &&
                                                          !Array.isArray(value),
                                                      )
                                                        ? Object.assign({}, ...values)
                                                        : values[0]
                                                      return isAll(merged)
                                                        ? Effect.succeed(merged)
                                                        : Effect.fail(
                                                            new SchemaIssue.InvalidValue(
                                                              undefined,
                                                              merged,
                                                            ),
                                                          )
                                                    }),
                                                  ),
                                                ),
                                                encode: SchemaGetter.passthrough({ strict: false }),
                                              }),
                                            )
                                          })(),
                                        ),
                                        zulip_update_announcements_stream_id: Schema.optionalKey(
                                          Schema.Number.check(Schema.isInt()).annotate({
                                            description:
                                              'The ID of the channel to which automated messages announcing\nnew features or other end-user updates about the Zulip software are sent.\n\nWill be `-1` if such automated messages are disabled.\n\nSince these automated messages are sent by the server, this field is\nprimarily relevant to clients containing UI for changing it.\n\n**Changes**: New in Zulip 9.0 (feature level 242).\n',
                                          }),
                                        ),
                                      }),
                                      [Schema.Record(Schema.String, Schema.Unknown)],
                                    )
                                      .check(
                                        Schema.makeFilter((input) =>
                                          Object.keys(input).every((key) =>
                                            [
                                              'allow_message_editing',
                                              'authentication_methods',
                                              'can_access_all_users_group',
                                              'can_create_groups',
                                              'can_create_bots_group',
                                              'can_create_write_only_bots_group',
                                              'can_create_public_channel_group',
                                              'can_create_private_channel_group',
                                              'can_create_web_public_channel_group',
                                              'can_add_custom_emoji_group',
                                              'can_add_subscribers_group',
                                              'can_delete_any_message_group',
                                              'can_delete_own_message_group',
                                              'can_set_delete_message_policy_group',
                                              'can_set_topics_policy_group',
                                              'can_invite_users_group',
                                              'can_mention_many_users_group',
                                              'can_move_messages_between_channels_group',
                                              'can_move_messages_between_topics_group',
                                              'can_resolve_topics_group',
                                              'can_manage_all_groups',
                                              'can_manage_billing_group',
                                              'can_summarize_topics_group',
                                              'create_multiuse_invite_group',
                                              'default_avatar_source',
                                              'default_code_block_language',
                                              'default_language',
                                              'description',
                                              'digest_emails_enabled',
                                              'digest_weekday',
                                              'direct_message_initiator_group',
                                              'direct_message_permission_group',
                                              'disallow_disposable_email_addresses',
                                              'email_changes_disabled',
                                              'enable_read_receipts',
                                              'emails_restricted_to_domains',
                                              'enable_guest_user_dm_warning',
                                              'enable_guest_user_indicator',
                                              'enable_spectator_access',
                                              'gif_rating_policy',
                                              'icon_source',
                                              'icon_url',
                                              'media_preview_size',
                                              'inline_image_preview',
                                              'inline_url_embed_preview',
                                              'invite_required',
                                              'jitsi_server_url',
                                              'logo_source',
                                              'logo_url',
                                              'topics_policy',
                                              'mandatory_topics',
                                              'max_file_upload_size_mib',
                                              'message_content_allowed_in_email_notifications',
                                              'message_content_delete_limit_seconds',
                                              'message_content_edit_limit_seconds',
                                              'message_edit_history_visibility_policy',
                                              'moderation_request_channel_id',
                                              'move_messages_within_stream_limit_seconds',
                                              'move_messages_between_streams_limit_seconds',
                                              'name',
                                              'name_changes_disabled',
                                              'night_logo_source',
                                              'night_logo_url',
                                              'new_stream_announcements_stream_id',
                                              'org_type',
                                              'plan_type',
                                              'presence_disabled',
                                              'push_notifications_enabled',
                                              'push_notifications_enabled_end_timestamp',
                                              'rendered_description',
                                              'require_e2ee_push_notifications',
                                              'require_unique_names',
                                              'send_channel_events_messages',
                                              'send_welcome_emails',
                                              'signup_announcements_stream_id',
                                              'upload_quota_mib',
                                              'video_chat_provider',
                                              'waiting_period_threshold',
                                              'want_advertise_in_communities_directory',
                                              'welcome_message_custom_text',
                                              'workplace_users_group',
                                              'zulip_update_announcements_stream_id',
                                            ].includes(key),
                                          ),
                                        ),
                                      )
                                      .annotate({
                                        description:
                                          'An object containing the properties that have changed.\n\n**Changes**: In Zulip 10.0 (feature level 316), `edit_topic_policy`\nproperty was removed and replaced by `can_move_messages_between_topics_group`\nrealm setting.\n\nIn Zulip 7.0 (feature level 183), the\n`community_topic_editing_limit_seconds` property was removed.\nIt was documented as potentially returned as a changed property\nin this event, but in fact it was only ever returned in the\n[`POST /register`](/api/register-queue) response.\n\nBefore Zulip 6.0 (feature level 150), on changing any of\n`allow_message_editing`, `message_content_edit_limit_seconds`, or\n`edit_topic_policy` settings, this object included all the three settings\nirrespective of which of these settings were changed. Now, a separate event\nis sent for each changed setting.\n',
                                      }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'property', 'data'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    "The more general of two event types that may be used when\nsending an event to all users in a Zulip organization when\nthe configuration of the organization (realm) has changed.\n\nUnlike the simpler [realm/update](#realm-update) event format, this\nevent type supports multiple properties being changed in a\nsingle event.\n\nThis event is also sent when deactivating or reactivating a user\nfor settings set to anonymous user groups which the user is direct\nmember of. When deactivating the user, event is only sent to users\nwho cannot access the deactivated user.\n\n**Changes**: Starting with Zulip 10.0 (feature level 303), this\nevent can also be sent when deactivating or reactivating a user.\n\nIn Zulip 7.0 (feature level 163), the realm setting\n`email_address_visibility` was removed. It was replaced by a [user\nsetting](/api/update-settings#parameter-email_address_visibility) with\na [realm user default][user-defaults], with the encoding of different\nvalues preserved. Clients can support all versions by supporting the\ncurrent API and treating every user as having the realm's\n`email_address_visibility` value.\n\n[user-defaults]: /api/update-realm-user-settings-defaults#parameter-email_address_visibility\n",
                                  jsonSchemaExamples: [
                                    {
                                      type: 'realm',
                                      op: 'update_dict',
                                      property: 'default',
                                      data: { message_content_edit_limit_seconds: 600 },
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('realm_user_settings_defaults')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('update')),
                                  property: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description: 'The name of the property that was changed.\n',
                                    }),
                                  ),
                                  value: Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Boolean,
                                      Schema.Number.check(Schema.isInt()),
                                      Schema.String,
                                    ]).annotate({
                                      description: 'The new value of the property.\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'property', 'value'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event sent to all users in a Zulip organization when the\n[default settings for new users][new-user-defaults]\nof the organization (realm) have changed.\n\n[new-user-defaults]: /help/configure-default-new-user-settings\n\nSee [PATCH /realm/user_settings_defaults](/api/update-realm-user-settings-defaults)\nfor details on possible properties.\n\n**Changes**: New in Zulip 5.0 (feature level 95).\n',
                                  jsonSchemaExamples: [
                                    {
                                      type: 'realm_user_settings_defaults',
                                      op: 'update',
                                      property: 'left_side_userlist',
                                      value: false,
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('drafts')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('add')),
                                  drafts: Schema.optionalKey(
                                    Schema.Array(DraftSchema).annotate({
                                      description:
                                        'An array containing objects for the newly created drafts.\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'drafts'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event containing details of newly created drafts.\n',
                                  jsonSchemaExamples: [
                                    {
                                      type: 'drafts',
                                      op: 'add',
                                      drafts: [
                                        {
                                          id: 17,
                                          type: 'private',
                                          to: [6],
                                          topic: '',
                                          content: 'Hello there!',
                                          timestamp: 15954790200,
                                        },
                                      ],
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('drafts')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('update')),
                                  draft: Schema.optionalKey(DraftSchema),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'draft'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description: 'Event containing details for an edited draft.\n',
                                  jsonSchemaExamples: [
                                    {
                                      type: 'drafts',
                                      op: 'update',
                                      draft: {
                                        id: 17,
                                        type: 'private',
                                        to: [6, 7, 8, 9, 10],
                                        topic: '',
                                        content: 'Hello everyone!',
                                        timestamp: 15954790200,
                                      },
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('drafts')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('remove')),
                                  draft_id: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'The ID of the draft that was just deleted.\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'draft_id'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description: 'Event containing the ID of a deleted draft.\n',
                                  jsonSchemaExamples: [
                                    { type: 'drafts', op: 'remove', draft_id: 17 },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('navigation_view')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('add')),
                                  navigation_view: Schema.optionalKey(NavigationViewSchema),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'navigation_view'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event containing details of a newly configured navigation view.\n\n**Changes**: New in Zulip 11.0 (feature level 390).\n',
                                  jsonSchemaExamples: [
                                    {
                                      type: 'navigation_view',
                                      op: 'add',
                                      navigation_view: {
                                        fragment: 'narrow/is/alerted',
                                        is_pinned: true,
                                        name: 'Alert Words',
                                      },
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('navigation_view')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('update')),
                                  fragment: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'The unique URL hash of the navigation view being updated.\n',
                                    }),
                                  ),
                                  data: Schema.optionalKey(
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        name: Schema.optionalKey(
                                          Schema.NullOr(Schema.String).annotate({
                                            description:
                                              'The user-facing name for custom navigation views. Omit this field for built-in views.\n',
                                          }),
                                        ),
                                        is_pinned: Schema.optionalKey(
                                          Schema.NullOr(Schema.Boolean).annotate({
                                            description:
                                              'Determines whether the view is pinned (true) or hidden in the menu (false).\n',
                                          }),
                                        ),
                                      }),
                                      [Schema.Record(Schema.String, Schema.Unknown)],
                                    )
                                      .check(
                                        Schema.makeFilter((input) =>
                                          Object.keys(input).every((key) =>
                                            ['name', 'is_pinned'].includes(key),
                                          ),
                                        ),
                                      )
                                      .annotate({
                                        description:
                                          'A dictionary containing the updated properties of the navigation view.\n',
                                      }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'fragment', 'data'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event containing details of an update to an existing navigation view.\n\n**Changes**: New in Zulip 11.0 (feature level 390).\n',
                                  jsonSchemaExamples: [
                                    {
                                      type: 'navigation_view',
                                      op: 'update',
                                      fragment: 'narrow/is/alerted',
                                      data: { is_pinned: false },
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('navigation_view')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('remove')),
                                  fragment: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'The unique URL hash of the navigation view that was just deleted.\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'fragment'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event containing the fragment of a deleted navigation view.\n\n**Changes**: New in Zulip 11.0 (feature level 390).\n',
                                  jsonSchemaExamples: [
                                    {
                                      type: 'navigation_view',
                                      op: 'remove',
                                      fragment: 'narrow/is/mentioned',
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('saved_snippets')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('add')),
                                  saved_snippet: Schema.optionalKey(SavedSnippetSchema),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'saved_snippet'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event containing details of a newly created saved snippet.\n\n**Changes**: New in Zulip 10.0 (feature level 297).\n',
                                  jsonSchemaExamples: [
                                    {
                                      type: 'saved_snippets',
                                      op: 'add',
                                      saved_snippet: {
                                        id: 1,
                                        title: 'Example',
                                        content: 'Welcome to the organization.',
                                        date_created: 1681662420,
                                      },
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('saved_snippets')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('update')),
                                  saved_snippet: Schema.optionalKey(SavedSnippetSchema),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'saved_snippet'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event containing details of the edited saved snippet.\n\nClients should update the existing saved snippet with the\nID provided in the `saved_snippet` object.\n\n**Changes**: New in Zulip 10.0 (feature level 368).\n',
                                  jsonSchemaExamples: [
                                    {
                                      type: 'saved_snippets',
                                      op: 'update',
                                      saved_snippet: {
                                        id: 1,
                                        title: 'Example',
                                        content: 'Welcome to the organization.',
                                        date_created: 1681662420,
                                      },
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('saved_snippets')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('remove')),
                                  saved_snippet_id: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description:
                                        'The ID of the saved snippet that was just deleted.\n\n**Changes**: New in Zulip 10.0 (feature level 297).\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'saved_snippet_id'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event containing the ID of a deleted saved snippet.\n\n**Changes**: New in Zulip 10.0 (feature level 297).\n',
                                  jsonSchemaExamples: [
                                    { type: 'saved_snippets', op: 'remove', saved_snippet_id: 17 },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('reminders')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('add')),
                                  reminders: Schema.optionalKey(
                                    Schema.Array(ReminderSchema).annotate({
                                      description:
                                        'An array of objects containing details of the newly created\nreminders.\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'reminders'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    "Event sent to a user's clients when a reminder is scheduled.\n\n**Changes**: New in Zulip 11.0 (feature level 399).\n",
                                  jsonSchemaExamples: [
                                    {
                                      type: 'reminders',
                                      op: 'add',
                                      reminders: [
                                        {
                                          reminder_id: 17,
                                          type: 'private',
                                          to: [6],
                                          content: 'Hello there!',
                                          rendered_content: '<p>Hello there!</p>',
                                          scheduled_delivery_timestamp: 1681662420,
                                          failed: false,
                                          reminder_target_message_id: 42,
                                        },
                                      ],
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('reminders')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('remove')),
                                  reminder_id: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'The ID of the reminder that was deleted.\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'reminder_id'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    "Event sent to a user's clients when a reminder\nis deleted.\n\n**Changes**: New in Zulip 11.0 (feature level 399).\n",
                                  jsonSchemaExamples: [
                                    { type: 'reminders', op: 'remove', reminder_id: 17 },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('scheduled_messages')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('add')),
                                  scheduled_messages: Schema.optionalKey(
                                    Schema.Array(ScheduledMessageSchema).annotate({
                                      description:
                                        'An array of objects containing details of the newly created\nscheduled messages.\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'scheduled_messages'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    "Event sent to a user's clients when scheduled messages\nare created.\n\n**Changes**: New in Zulip 7.0 (feature level 179).\n",
                                  jsonSchemaExamples: [
                                    {
                                      type: 'scheduled_messages',
                                      op: 'add',
                                      scheduled_messages: [
                                        {
                                          scheduled_message_id: 17,
                                          type: 'private',
                                          to: [6],
                                          content: 'Hello there!',
                                          rendered_content: '<p>Hello there!</p>',
                                          scheduled_delivery_timestamp: 1681662420,
                                          failed: false,
                                        },
                                      ],
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('scheduled_messages')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('update')),
                                  scheduled_message: Schema.optionalKey(ScheduledMessageSchema),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'scheduled_message'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    "Event sent to a user's clients when a scheduled message\nis edited.\n\n**Changes**: New in Zulip 7.0 (feature level 179).\n",
                                  jsonSchemaExamples: [
                                    {
                                      type: 'scheduled_messages',
                                      op: 'update',
                                      scheduled_message: {
                                        scheduled_message_id: 17,
                                        type: 'private',
                                        to: [6],
                                        content: 'Hello there!',
                                        rendered_content: '<p>Hello there!</p>',
                                        scheduled_delivery_timestamp: 1681662420,
                                        failed: false,
                                      },
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('scheduled_messages')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('remove')),
                                  scheduled_message_id: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description:
                                        'The ID of the scheduled message that was deleted.\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'scheduled_message_id'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    "Event sent to a user's clients when a scheduled message\nis deleted.\n\n**Changes**: New in Zulip 7.0 (feature level 179).\n",
                                  jsonSchemaExamples: [
                                    {
                                      type: 'scheduled_messages',
                                      op: 'remove',
                                      scheduled_message_id: 17,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('channel_folder')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('add')),
                                  channel_folder: Schema.optionalKey(ChannelFolderSchema),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'channel_folder'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event sent to users in an organization when a channel folder is created.\n\n**Changes**: New in Zulip 11.0 (feature level 389).\n',
                                  jsonSchemaExamples: [
                                    {
                                      type: 'channel_folder',
                                      op: 'add',
                                      channel_folder: {
                                        name: 'fronted',
                                        creator_id: 9,
                                        date_created: 1717484476,
                                        description: 'Channels for frontend discussions',
                                        rendered_description:
                                          '<p>Channels for frontend discussions</p>',
                                        order: 1,
                                        id: 2,
                                        is_archived: false,
                                      },
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('channel_folder')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('update')),
                                  channel_folder_id: Schema.optionalKey(
                                    Schema.Number.annotate({
                                      description: 'ID of the updated channel folder.\n',
                                    }),
                                  ),
                                  data: Schema.optionalKey(
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        name: Schema.optionalKey(
                                          Schema.String.annotate({
                                            description:
                                              "The new name of the channel folder. Only present if the channel\nfolder's name changed.\n",
                                          }),
                                        ),
                                        description: Schema.optionalKey(
                                          Schema.String.annotate({
                                            description:
                                              "The new description of the channel folder. Only present if the\ndescription changed.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n",
                                          }),
                                        ),
                                        rendered_description: Schema.optionalKey(
                                          Schema.String.annotate({
                                            description:
                                              'The new rendered description of the channel folder. Only present\nif the description changed.\n',
                                          }),
                                        ),
                                        is_archived: Schema.optionalKey(
                                          Schema.Boolean.annotate({
                                            description:
                                              'Whether the channel folder is archived or not. Only present if\nthe channel folder is archived or unarchived.\n',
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
                                              'description',
                                              'rendered_description',
                                              'is_archived',
                                            ].includes(key),
                                          ),
                                        ),
                                      )
                                      .annotate({
                                        description:
                                          'Dictionary containing the changed details of the channel folder.\n',
                                      }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'channel_folder_id', 'data'].includes(
                                        key,
                                      ),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event sent to users in an organization when a channel folder is updated.\n\n**Changes**: New in Zulip 11.0 (feature level 389).\n',
                                  jsonSchemaExamples: [
                                    {
                                      type: 'channel_folder',
                                      op: 'update',
                                      data: { name: 'New frontend' },
                                      id: 0,
                                    },
                                  ],
                                }),
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.optionalKey(EventIdSchemaSchema),
                                  type: Schema.optionalKey(
                                    (() => {
                                      const M0 = EventTypeSchemaSchema
                                      const M1 = Schema.Literal('channel_folder')
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  (value) =>
                                                    typeof value === 'object' &&
                                                    value !== null &&
                                                    !Array.isArray(value),
                                                )
                                                  ? Object.assign({}, ...values)
                                                  : values[0]
                                                return isAll(merged)
                                                  ? Effect.succeed(merged)
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  op: Schema.optionalKey(Schema.Literal('reorder')),
                                  order: Schema.optionalKey(
                                    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                                      description:
                                        'A list of channel folder IDs representing the new order.\n',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'type', 'op', 'order'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Event sent to users in an organization when channel folders are reordered.\n\n**Changes**: New in Zulip 11.0 (feature level 418).\n',
                                  jsonSchemaExamples: [
                                    {
                                      type: 'channel_folder',
                                      op: 'reorder',
                                      order: [3, 1, 2],
                                      id: 0,
                                    },
                                  ],
                                }),
                            ]),
                          ).annotate({
                            description:
                              'An array of `event` objects (possibly zero-length if `dont_block` is\nset) with IDs newer than `last_event_id`. Event IDs are\nguaranteed to be increasing, but they are not guaranteed to be\nconsecutive.\n',
                          }),
                        ),
                        queue_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The ID of the registered queue.\n',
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
                              'events',
                              'queue_id',
                            ].includes(key),
                          ),
                        ),
                      )
                      .annotate({
                        jsonSchemaExamples: [
                          {
                            queue_id: 'fb67bf8a-c031-47cc-84cf-ed80accacda8',
                            events: [
                              {
                                id: 0,
                                message: {
                                  avatar_url: 'https://url/for/othello-bots/avatar',
                                  client: 'website',
                                  content: 'I come not, friends, to steal away your hearts.',
                                  content_type: 'text/x-markdown',
                                  display_recipient: 'Denmark',
                                  id: 12345678,
                                  recipient_id: 12314,
                                  sender_email: 'othello-bot@example.com',
                                  sender_full_name: 'Othello Bot',
                                  sender_id: 13215,
                                  sender_realm_str: 'example',
                                  topic_links: [],
                                  timestamp: 1375978403,
                                  type: 'stream',
                                },
                                type: 'message',
                              },
                              {
                                id: 1,
                                message: {
                                  avatar_url: 'https://url/for/othello-bots/avatar',
                                  client: 'website',
                                  content: 'With mirth and laughter let old wrinkles come.',
                                  content_type: 'text/x-markdown',
                                  display_recipient: [
                                    {
                                      email: 'hamlet@example.com',
                                      full_name: 'Hamlet of Denmark',
                                      id: 31572,
                                    },
                                  ],
                                  id: 12345679,
                                  recipient_id: 18391,
                                  sender_email: 'othello-bot@example.com',
                                  sender_full_name: 'Othello Bot',
                                  sender_id: 13215,
                                  sender_realm_str: 'example',
                                  subject: '',
                                  topic_links: [],
                                  timestamp: 1375978404,
                                  type: 'private',
                                },
                                type: 'message',
                              },
                            ],
                            msg: '',
                            result: 'success',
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
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
              ),
            },
          },
        },
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = BadEventQueueIdErrorSchema
                    const M1 = Schema.Unknown.annotate({
                      description:
                        '#### BAD_EVENT_QUEUE_ID errors\n\nThis error occurs if the target event queue has been garbage collected.\nA compliant client will handle this error by re-initializing itself\n(e.g. a Zulip web app browser window will reload in this case).\n\nSee [the /register endpoint docs](/api/register-queue) for details on how to\nhandle these correctly.\n\nThe following is the error response in such case:\n',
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
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queue_id: Schema.String,
          last_event_id: Schema.optionalKey(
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
          dont_block: Schema.String.check(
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
  .delete(
    '/events',
    describeRoute({
      operationId: 'delete-queue',
      summary: 'Delete an event queue',
      tags: ['real_time_events'],
      description: 'Delete a previously registered queue.\n',
      responses: {
        '200': SimpleSuccessResponse,
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = BadEventQueueIdErrorSchema
                    const M1 = Schema.Unknown.annotate({
                      description:
                        'A typical JSON response for when the `queue_id` is non-existent or the\nassociated queue has already been deleted:\n',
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
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queue_id: Schema.String.annotate({
            description:
              'The ID of an event queue that was previously registered via\n`POST /api/v1/register` (see [Register a queue](/api/register-queue)).\n',
            jsonSchemaExamples: ['fb67bf8a-c031-47cc-84cf-ed80accacda8'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
