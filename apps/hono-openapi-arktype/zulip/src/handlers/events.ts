import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type(JsonSuccessBaseSchema).and(
                  type({
                    'result?': 'unknown',
                    'msg?': 'unknown',
                    'ignored_parameters_unsupported?': 'unknown',
                    'events?': type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(
                                                            type(
                                                              type(
                                                                type(
                                                                  type(
                                                                    type(
                                                                      type(
                                                                        type(
                                                                          type(
                                                                            type(
                                                                              type(
                                                                                type(
                                                                                  type(
                                                                                    type(
                                                                                      type(
                                                                                        type(
                                                                                          type(
                                                                                            type(
                                                                                              type(
                                                                                                type(
                                                                                                  type(
                                                                                                    type(
                                                                                                      type(
                                                                                                        type(
                                                                                                          type(
                                                                                                            type(
                                                                                                              type(
                                                                                                                type(
                                                                                                                  type(
                                                                                                                    type(
                                                                                                                      type(
                                                                                                                        type(
                                                                                                                          type(
                                                                                                                            type(
                                                                                                                              type(
                                                                                                                                type(
                                                                                                                                  type(
                                                                                                                                    type(
                                                                                                                                      type(
                                                                                                                                        type(
                                                                                                                                          type(
                                                                                                                                            type(
                                                                                                                                              type(
                                                                                                                                                type(
                                                                                                                                                  type(
                                                                                                                                                    type(
                                                                                                                                                      type(
                                                                                                                                                        type(
                                                                                                                                                          type(
                                                                                                                                                            type(
                                                                                                                                                              type(
                                                                                                                                                                type(
                                                                                                                                                                  type(
                                                                                                                                                                    type(
                                                                                                                                                                      type(
                                                                                                                                                                        type(
                                                                                                                                                                          type(
                                                                                                                                                                            type(
                                                                                                                                                                              type(
                                                                                                                                                                                type(
                                                                                                                                                                                  type(
                                                                                                                                                                                    type(
                                                                                                                                                                                      type(
                                                                                                                                                                                        type(
                                                                                                                                                                                          type(
                                                                                                                                                                                            type(
                                                                                                                                                                                              type(
                                                                                                                                                                                                type(
                                                                                                                                                                                                  type(
                                                                                                                                                                                                    type(
                                                                                                                                                                                                      type(
                                                                                                                                                                                                        type(
                                                                                                                                                                                                          type(
                                                                                                                                                                                                            {
                                                                                                                                                                                                              'id?':
                                                                                                                                                                                                                EventIdSchemaSchema,
                                                                                                                                                                                                              'type?':
                                                                                                                                                                                                                type(
                                                                                                                                                                                                                  EventTypeSchemaSchema,
                                                                                                                                                                                                                ).and(
                                                                                                                                                                                                                  "'alert_words'",
                                                                                                                                                                                                                ),
                                                                                                                                                                                                              'alert_words?':
                                                                                                                                                                                                                type(
                                                                                                                                                                                                                  'string[]',
                                                                                                                                                                                                                ).describe(
                                                                                                                                                                                                                  'An array of strings, where each string is an alert word (or phrase)\nconfigured by the user.\n',
                                                                                                                                                                                                                ),
                                                                                                                                                                                                              '+': 'reject',
                                                                                                                                                                                                            },
                                                                                                                                                                                                          ).describe(
                                                                                                                                                                                                            "Event sent to a user's clients when that user's set of configured\n[alert words](/help/dm-mention-alert-notifications#alert-words) have changed.\n",
                                                                                                                                                                                                          ),
                                                                                                                                                                                                        ).or(
                                                                                                                                                                                                          type(
                                                                                                                                                                                                            {
                                                                                                                                                                                                              'id?':
                                                                                                                                                                                                                EventIdSchemaSchema,
                                                                                                                                                                                                              'type?':
                                                                                                                                                                                                                type(
                                                                                                                                                                                                                  EventTypeSchemaSchema,
                                                                                                                                                                                                                ).and(
                                                                                                                                                                                                                  "'user_settings'",
                                                                                                                                                                                                                ),
                                                                                                                                                                                                              'op?':
                                                                                                                                                                                                                "'update'",
                                                                                                                                                                                                              'property?':
                                                                                                                                                                                                                type(
                                                                                                                                                                                                                  'string',
                                                                                                                                                                                                                ).describe(
                                                                                                                                                                                                                  'Name of the changed setting.\n',
                                                                                                                                                                                                                ),
                                                                                                                                                                                                              'value?':
                                                                                                                                                                                                                type(
                                                                                                                                                                                                                  'boolean | number.integer | string',
                                                                                                                                                                                                                ).describe(
                                                                                                                                                                                                                  'New value of the changed setting.\n',
                                                                                                                                                                                                                ),
                                                                                                                                                                                                              'language_name?':
                                                                                                                                                                                                                type(
                                                                                                                                                                                                                  'string',
                                                                                                                                                                                                                ).describe(
                                                                                                                                                                                                                  'Present only if the setting to be changed is\n`default_language`. Contains the name of the\nnew default language in English.\n',
                                                                                                                                                                                                                ),
                                                                                                                                                                                                              '+': 'reject',
                                                                                                                                                                                                            },
                                                                                                                                                                                                          ).describe(
                                                                                                                                                                                                            "Event sent to a user's clients when that user's settings have changed.\n\n**Changes**: In Zulip 12.0 (feature level 439), the deprecated, legacy\n`update_display_settings` and `update_global_notifications` event types\nwere removed entirely. All clients should be using this event type for\nupdates to a user's settings.\n\nNew in Zulip 5.0 (feature level 89), replaced and deprecated the\n`update_display_settings` and `update_global_notifications` event types.\n",
                                                                                                                                                                                                          ),
                                                                                                                                                                                                        ),
                                                                                                                                                                                                      ).or(
                                                                                                                                                                                                        type(
                                                                                                                                                                                                          {
                                                                                                                                                                                                            'id?':
                                                                                                                                                                                                              EventIdSchemaSchema,
                                                                                                                                                                                                            'type?':
                                                                                                                                                                                                              type(
                                                                                                                                                                                                                EventTypeSchemaSchema,
                                                                                                                                                                                                              ).and(
                                                                                                                                                                                                                "'realm_user'",
                                                                                                                                                                                                              ),
                                                                                                                                                                                                            'op?':
                                                                                                                                                                                                              "'update'",
                                                                                                                                                                                                            'person?':
                                                                                                                                                                                                              type(
                                                                                                                                                                                                                type(
                                                                                                                                                                                                                  type(
                                                                                                                                                                                                                    type(
                                                                                                                                                                                                                      type(
                                                                                                                                                                                                                        type(
                                                                                                                                                                                                                          type(
                                                                                                                                                                                                                            type(
                                                                                                                                                                                                                              type(
                                                                                                                                                                                                                                type(
                                                                                                                                                                                                                                  type(
                                                                                                                                                                                                                                    {
                                                                                                                                                                                                                                      'user_id?':
                                                                                                                                                                                                                                        type(
                                                                                                                                                                                                                                          'number.integer',
                                                                                                                                                                                                                                        ).describe(
                                                                                                                                                                                                                                          'The ID of modified user.\n',
                                                                                                                                                                                                                                        ),
                                                                                                                                                                                                                                      'full_name?':
                                                                                                                                                                                                                                        type(
                                                                                                                                                                                                                                          'string',
                                                                                                                                                                                                                                        ).describe(
                                                                                                                                                                                                                                          'The new full name for the user.\n',
                                                                                                                                                                                                                                        ),
                                                                                                                                                                                                                                      '+': 'reject',
                                                                                                                                                                                                                                    },
                                                                                                                                                                                                                                  ).describe(
                                                                                                                                                                                                                                    'When a user changes their full name.\n',
                                                                                                                                                                                                                                  ),
                                                                                                                                                                                                                                ).or(
                                                                                                                                                                                                                                  type(
                                                                                                                                                                                                                                    {
                                                                                                                                                                                                                                      'user_id?':
                                                                                                                                                                                                                                        type(
                                                                                                                                                                                                                                          'number.integer',
                                                                                                                                                                                                                                        ).describe(
                                                                                                                                                                                                                                          'The ID of the user who is affected by this change.\n',
                                                                                                                                                                                                                                        ),
                                                                                                                                                                                                                                      'avatar_url?':
                                                                                                                                                                                                                                        type(
                                                                                                                                                                                                                                          'string',
                                                                                                                                                                                                                                        ).describe(
                                                                                                                                                                                                                                          'The URL of the new avatar for the user.\n',
                                                                                                                                                                                                                                        ),
                                                                                                                                                                                                                                      'avatar_source?':
                                                                                                                                                                                                                                        type(
                                                                                                                                                                                                                                          'string',
                                                                                                                                                                                                                                        ).describe(
                                                                                                                                                                                                                                          'The new avatar data source type for the user. Valid values are:\n\n- "G" = Hosted by Gravatar\n- "J" = Generated using Jdenticon\n- "U" = Uploaded by user\n\n**Changes**: The "J" value is new in Zulip 12.0 (feature level 466).\n',
                                                                                                                                                                                                                                        ),
                                                                                                                                                                                                                                      'avatar_url_medium?':
                                                                                                                                                                                                                                        type(
                                                                                                                                                                                                                                          'string',
                                                                                                                                                                                                                                        ).describe(
                                                                                                                                                                                                                                          'The new medium-size avatar URL for user.\n',
                                                                                                                                                                                                                                        ),
                                                                                                                                                                                                                                      'avatar_version?':
                                                                                                                                                                                                                                        type(
                                                                                                                                                                                                                                          'number.integer',
                                                                                                                                                                                                                                        ).describe(
                                                                                                                                                                                                                                          "The version number for the user's avatar. This is useful\nfor cache-busting.\n",
                                                                                                                                                                                                                                        ),
                                                                                                                                                                                                                                      '+': 'reject',
                                                                                                                                                                                                                                    },
                                                                                                                                                                                                                                  ).describe(
                                                                                                                                                                                                                                    'When a user changes their avatar.\n',
                                                                                                                                                                                                                                  ),
                                                                                                                                                                                                                                ),
                                                                                                                                                                                                                              ).or(
                                                                                                                                                                                                                                type(
                                                                                                                                                                                                                                  {
                                                                                                                                                                                                                                    'user_id?':
                                                                                                                                                                                                                                      type(
                                                                                                                                                                                                                                        'number.integer',
                                                                                                                                                                                                                                      ).describe(
                                                                                                                                                                                                                                        'The ID of modified user.\n',
                                                                                                                                                                                                                                      ),
                                                                                                                                                                                                                                    'email?':
                                                                                                                                                                                                                                      type(
                                                                                                                                                                                                                                        'string',
                                                                                                                                                                                                                                      ).describe(
                                                                                                                                                                                                                                        'The Zulip API email of the user.\n\n**Deprecated**: This field will be removed in a future\nrelease as it is redundant with the `user_id`.\n',
                                                                                                                                                                                                                                      ),
                                                                                                                                                                                                                                    'timezone?':
                                                                                                                                                                                                                                      type(
                                                                                                                                                                                                                                        'string',
                                                                                                                                                                                                                                      ).describe(
                                                                                                                                                                                                                                        'The IANA identifier of the new profile time zone for the user.\n',
                                                                                                                                                                                                                                      ),
                                                                                                                                                                                                                                    '+': 'reject',
                                                                                                                                                                                                                                  },
                                                                                                                                                                                                                                ).describe(
                                                                                                                                                                                                                                  'When a user changes their [profile time zone](/help/change-your-timezone).\n',
                                                                                                                                                                                                                                ),
                                                                                                                                                                                                                              ),
                                                                                                                                                                                                                            ).or(
                                                                                                                                                                                                                              type(
                                                                                                                                                                                                                                {
                                                                                                                                                                                                                                  'user_id?':
                                                                                                                                                                                                                                    type(
                                                                                                                                                                                                                                      'number.integer',
                                                                                                                                                                                                                                    ).describe(
                                                                                                                                                                                                                                      'The ID of the user/bot whose owner has changed.\n',
                                                                                                                                                                                                                                    ),
                                                                                                                                                                                                                                  'bot_owner_id?':
                                                                                                                                                                                                                                    type(
                                                                                                                                                                                                                                      'number.integer',
                                                                                                                                                                                                                                    ).describe(
                                                                                                                                                                                                                                      'The user ID of the new bot owner.\n',
                                                                                                                                                                                                                                    ),
                                                                                                                                                                                                                                  '+': 'reject',
                                                                                                                                                                                                                                },
                                                                                                                                                                                                                              ).describe(
                                                                                                                                                                                                                                'When the owner of a bot changes.\n',
                                                                                                                                                                                                                              ),
                                                                                                                                                                                                                            ),
                                                                                                                                                                                                                          ).or(
                                                                                                                                                                                                                            type(
                                                                                                                                                                                                                              {
                                                                                                                                                                                                                                'user_id?':
                                                                                                                                                                                                                                  type(
                                                                                                                                                                                                                                    'number.integer',
                                                                                                                                                                                                                                  ).describe(
                                                                                                                                                                                                                                    'The ID of the user affected by this change.\n',
                                                                                                                                                                                                                                  ),
                                                                                                                                                                                                                                'role?':
                                                                                                                                                                                                                                  type(
                                                                                                                                                                                                                                    '100 | 200 | 300 | 400 | 600',
                                                                                                                                                                                                                                  ).describe(
                                                                                                                                                                                                                                    'The new [role](/api/roles-and-permissions) of the user.\n',
                                                                                                                                                                                                                                  ),
                                                                                                                                                                                                                                '+': 'reject',
                                                                                                                                                                                                                              },
                                                                                                                                                                                                                            ).describe(
                                                                                                                                                                                                                              'When the [role](/help/user-roles) of a user changes.\n',
                                                                                                                                                                                                                            ),
                                                                                                                                                                                                                          ),
                                                                                                                                                                                                                        ).or(
                                                                                                                                                                                                                          type(
                                                                                                                                                                                                                            {
                                                                                                                                                                                                                              'user_id?':
                                                                                                                                                                                                                                type(
                                                                                                                                                                                                                                  'number.integer',
                                                                                                                                                                                                                                ).describe(
                                                                                                                                                                                                                                  'The ID of the user affected by this change.\n',
                                                                                                                                                                                                                                ),
                                                                                                                                                                                                                              'delivery_email?':
                                                                                                                                                                                                                                type(
                                                                                                                                                                                                                                  'string | null',
                                                                                                                                                                                                                                ).describe(
                                                                                                                                                                                                                                  'The new delivery email of the user.\n\nThis value can be `null` if the affected user\nchanged their `email_address_visibility` setting\nsuch that you cannot access their real email.\n\n**Changes**: Before Zulip 7.0 (feature level 163),\n`null` was not a possible value for this event as\nit was only sent to the affected user when their\nemail address was changed.\n',
                                                                                                                                                                                                                                ),
                                                                                                                                                                                                                              '+': 'reject',
                                                                                                                                                                                                                            },
                                                                                                                                                                                                                          ).describe(
                                                                                                                                                                                                                            "When the value of a user's delivery email as visible to you changes,\neither due to the email address changing or your access to the user's\nemail changing via an update to their `email_address_visibility`\nsetting.\n\n**Changes**: Prior to Zulip 7.0 (feature level 163), this event was\nsent only to the affected user, and this event would only be triggered\nby changing the affected user's delivery email.\n",
                                                                                                                                                                                                                          ),
                                                                                                                                                                                                                        ),
                                                                                                                                                                                                                      ).or(
                                                                                                                                                                                                                        type(
                                                                                                                                                                                                                          {
                                                                                                                                                                                                                            'user_id?':
                                                                                                                                                                                                                              type(
                                                                                                                                                                                                                                'number.integer',
                                                                                                                                                                                                                              ).describe(
                                                                                                                                                                                                                                'The ID of the user affected by this change.\n',
                                                                                                                                                                                                                              ),
                                                                                                                                                                                                                            'custom_profile_field?':
                                                                                                                                                                                                                              type(
                                                                                                                                                                                                                                {
                                                                                                                                                                                                                                  'id?':
                                                                                                                                                                                                                                    type(
                                                                                                                                                                                                                                      'number.integer',
                                                                                                                                                                                                                                    ).describe(
                                                                                                                                                                                                                                      'The ID of the custom profile field which user updated.\n',
                                                                                                                                                                                                                                    ),
                                                                                                                                                                                                                                  'value?':
                                                                                                                                                                                                                                    type(
                                                                                                                                                                                                                                      'string | null',
                                                                                                                                                                                                                                    ).describe(
                                                                                                                                                                                                                                      "User's personal value for this custom profile field,\nor `null` if unset.\n",
                                                                                                                                                                                                                                    ),
                                                                                                                                                                                                                                  'rendered_value?':
                                                                                                                                                                                                                                    type(
                                                                                                                                                                                                                                      'string',
                                                                                                                                                                                                                                    ).describe(
                                                                                                                                                                                                                                      "The `value` rendered in HTML. Will only be present for\ncustom profile field types that support Markdown rendering.\n\nThis user-generated HTML content should be rendered\nusing the same CSS and client-side security protections\nas are used for message content.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n",
                                                                                                                                                                                                                                    ),
                                                                                                                                                                                                                                  '+': 'reject',
                                                                                                                                                                                                                                },
                                                                                                                                                                                                                              ).describe(
                                                                                                                                                                                                                                'Object containing details about the custom\nprofile data change.\n',
                                                                                                                                                                                                                              ),
                                                                                                                                                                                                                            '+': 'reject',
                                                                                                                                                                                                                          },
                                                                                                                                                                                                                        ).describe(
                                                                                                                                                                                                                          'When the user updates one of their custom profile\nfields.\n',
                                                                                                                                                                                                                        ),
                                                                                                                                                                                                                      ),
                                                                                                                                                                                                                    ).or(
                                                                                                                                                                                                                      type(
                                                                                                                                                                                                                        {
                                                                                                                                                                                                                          'user_id?':
                                                                                                                                                                                                                            type(
                                                                                                                                                                                                                              'number.integer',
                                                                                                                                                                                                                            ).describe(
                                                                                                                                                                                                                              'The ID of the user affected by this change.\n',
                                                                                                                                                                                                                            ),
                                                                                                                                                                                                                          'new_email?':
                                                                                                                                                                                                                            type(
                                                                                                                                                                                                                              'string',
                                                                                                                                                                                                                            ).describe(
                                                                                                                                                                                                                              "The new value of `email` for the user. The client\nshould update any data structures associated\nwith this user to use this new value as the\nuser's Zulip API email address.\n",
                                                                                                                                                                                                                            ),
                                                                                                                                                                                                                          '+': 'reject',
                                                                                                                                                                                                                        },
                                                                                                                                                                                                                      ).describe(
                                                                                                                                                                                                                        "When the Zulip API email address of a user changes,\neither due to the user's email address changing, or\ndue to changes in the user's\n[email address visibility][help-email-visibility].\n\n[help-email-visibility]: /help/configure-email-visibility\n",
                                                                                                                                                                                                                      ),
                                                                                                                                                                                                                    ),
                                                                                                                                                                                                                  ).or(
                                                                                                                                                                                                                    type(
                                                                                                                                                                                                                      {
                                                                                                                                                                                                                        'user_id?':
                                                                                                                                                                                                                          type(
                                                                                                                                                                                                                            'number.integer',
                                                                                                                                                                                                                          ).describe(
                                                                                                                                                                                                                            'The ID of the user affected by this change.\n',
                                                                                                                                                                                                                          ),
                                                                                                                                                                                                                        'is_active?':
                                                                                                                                                                                                                          type(
                                                                                                                                                                                                                            'boolean',
                                                                                                                                                                                                                          ).describe(
                                                                                                                                                                                                                            'A boolean describing whether the user account has been deactivated.\n',
                                                                                                                                                                                                                          ),
                                                                                                                                                                                                                        '+': 'reject',
                                                                                                                                                                                                                      },
                                                                                                                                                                                                                    ).describe(
                                                                                                                                                                                                                      "When a user is deactivated or reactivated. Only\nusers who can access the modified user under the\norganization's `can_access_all_users_group` policy\nwill receive this event.\n\nClients receiving a deactivation event should\nremove the user from all user groups in their data\nstructures, because deactivated users cannot be\nmembers of groups.\n\n**Changes**: Prior to Zulip 10.0 (feature level\n303), reactivation events were sent to users who\ncould not access the reactivated user due to a\n`can_access_all_users_group` policy. Also,\npreviously, Clients were not required to update\ngroup membership records during user deactivation.\n\nNew in Zulip 8.0 (feature level 222). Previously the server\nsent a `realm_user` event with `op` field set to `remove`\nwhen deactivating a user and a `realm_user` event with `op`\nfield set to `add` when reactivating a user.\n",
                                                                                                                                                                                                                    ),
                                                                                                                                                                                                                  ),
                                                                                                                                                                                                                ).or(
                                                                                                                                                                                                                  type(
                                                                                                                                                                                                                    {
                                                                                                                                                                                                                      'user_id?':
                                                                                                                                                                                                                        type(
                                                                                                                                                                                                                          'number.integer',
                                                                                                                                                                                                                        ).describe(
                                                                                                                                                                                                                          'The ID of the user affected by this change.\n',
                                                                                                                                                                                                                        ),
                                                                                                                                                                                                                      'is_imported_stub?':
                                                                                                                                                                                                                        type(
                                                                                                                                                                                                                          'boolean',
                                                                                                                                                                                                                        ).describe(
                                                                                                                                                                                                                          'This value is always `false`.',
                                                                                                                                                                                                                        ),
                                                                                                                                                                                                                      '+': 'reject',
                                                                                                                                                                                                                    },
                                                                                                                                                                                                                  ).describe(
                                                                                                                                                                                                                    'When an imported user logs into the organization for\nthe first time.\n\n**Changes**: New in Zulip 12.0 (feature level 433).\n',
                                                                                                                                                                                                                  ),
                                                                                                                                                                                                                ),
                                                                                                                                                                                                              )
                                                                                                                                                                                                                .or(
                                                                                                                                                                                                                  type(
                                                                                                                                                                                                                    {
                                                                                                                                                                                                                      'user_id?':
                                                                                                                                                                                                                        type(
                                                                                                                                                                                                                          'number.integer',
                                                                                                                                                                                                                        ).describe(
                                                                                                                                                                                                                          'The ID of the user affected by this change.\n',
                                                                                                                                                                                                                        ),
                                                                                                                                                                                                                      'date_joined?':
                                                                                                                                                                                                                        type(
                                                                                                                                                                                                                          'string',
                                                                                                                                                                                                                        ).describe(
                                                                                                                                                                                                                          'The time when the user logged in to their account\nfor the first time.\n',
                                                                                                                                                                                                                        ),
                                                                                                                                                                                                                      '+': 'reject',
                                                                                                                                                                                                                    },
                                                                                                                                                                                                                  ).describe(
                                                                                                                                                                                                                    'Sent when the `date_joined` value is updated after an\nimported stub user or a user created via the API logs\nin for the first time.\n\n**Changes**: New in Zulip 12.0 (feature level 475).\n',
                                                                                                                                                                                                                  ),
                                                                                                                                                                                                                )
                                                                                                                                                                                                                .describe(
                                                                                                                                                                                                                  'Object containing the changed details of the user.\nIt has multiple forms depending on the value changed.\n\n**Changes**: Removed `is_billing_admin` field in Zulip 10.0\n(feature level 363), as it was replaced by the\n`can_manage_billing_group` realm setting.\n',
                                                                                                                                                                                                                ),
                                                                                                                                                                                                            '+': 'reject',
                                                                                                                                                                                                          },
                                                                                                                                                                                                        ).describe(
                                                                                                                                                                                                          'Event sent generally to all users who can access the modified\nuser for changes in the set of users or those users metadata.\n\n**Changes**: Prior to Zulip 8.0 (feature level 228), this event\nwas sent to all users in the organization.\n',
                                                                                                                                                                                                        ),
                                                                                                                                                                                                      ),
                                                                                                                                                                                                    ).or(
                                                                                                                                                                                                      type(
                                                                                                                                                                                                        {
                                                                                                                                                                                                          'id?':
                                                                                                                                                                                                            EventIdSchemaSchema,
                                                                                                                                                                                                          'type?':
                                                                                                                                                                                                            type(
                                                                                                                                                                                                              EventTypeSchemaSchema,
                                                                                                                                                                                                            ).and(
                                                                                                                                                                                                              "'subscription'",
                                                                                                                                                                                                            ),
                                                                                                                                                                                                          'op?':
                                                                                                                                                                                                            "'add'",
                                                                                                                                                                                                          'subscriptions?':
                                                                                                                                                                                                            type(
                                                                                                                                                                                                              SubscriptionSchema,
                                                                                                                                                                                                            )
                                                                                                                                                                                                              .array()
                                                                                                                                                                                                              .describe(
                                                                                                                                                                                                                'A list of dictionaries where each dictionary contains\ninformation about one of the subscribed channels.\n\n**Changes**: Removed `email_address` field from the dictionary\nin Zulip 8.0 (feature level 226).\n\nRemoved `role` field from the dictionary\nin Zulip 6.0 (feature level 133).\n',
                                                                                                                                                                                                              ),
                                                                                                                                                                                                          '+': 'reject',
                                                                                                                                                                                                        },
                                                                                                                                                                                                      ).describe(
                                                                                                                                                                                                        "Event sent to a user's clients when that user's channel subscriptions\nhave changed (either the set of subscriptions or their properties).\n",
                                                                                                                                                                                                      ),
                                                                                                                                                                                                    ),
                                                                                                                                                                                                  ).or(
                                                                                                                                                                                                    type(
                                                                                                                                                                                                      {
                                                                                                                                                                                                        'id?':
                                                                                                                                                                                                          EventIdSchemaSchema,
                                                                                                                                                                                                        'type?':
                                                                                                                                                                                                          type(
                                                                                                                                                                                                            EventTypeSchemaSchema,
                                                                                                                                                                                                          ).and(
                                                                                                                                                                                                            "'subscription'",
                                                                                                                                                                                                          ),
                                                                                                                                                                                                        'op?':
                                                                                                                                                                                                          "'remove'",
                                                                                                                                                                                                        'subscriptions?':
                                                                                                                                                                                                          type(
                                                                                                                                                                                                            type(
                                                                                                                                                                                                              {
                                                                                                                                                                                                                'stream_id?':
                                                                                                                                                                                                                  type(
                                                                                                                                                                                                                    'number.integer',
                                                                                                                                                                                                                  ).describe(
                                                                                                                                                                                                                    'The ID of the channel.\n',
                                                                                                                                                                                                                  ),
                                                                                                                                                                                                                'name?':
                                                                                                                                                                                                                  type(
                                                                                                                                                                                                                    'string',
                                                                                                                                                                                                                  ).describe(
                                                                                                                                                                                                                    'The name of the channel.\n',
                                                                                                                                                                                                                  ),
                                                                                                                                                                                                                '+': 'reject',
                                                                                                                                                                                                              },
                                                                                                                                                                                                            ).describe(
                                                                                                                                                                                                              'Dictionary containing details about the unsubscribed channel.\n',
                                                                                                                                                                                                            ),
                                                                                                                                                                                                          )
                                                                                                                                                                                                            .array()
                                                                                                                                                                                                            .describe(
                                                                                                                                                                                                              'A list of dictionaries, where each dictionary contains\ninformation about one of the newly unsubscribed channels.\n',
                                                                                                                                                                                                            ),
                                                                                                                                                                                                        '+': 'reject',
                                                                                                                                                                                                      },
                                                                                                                                                                                                    ).describe(
                                                                                                                                                                                                      "Event sent to a user's clients when that user has been unsubscribed\nfrom one or more channels.\n",
                                                                                                                                                                                                    ),
                                                                                                                                                                                                  ),
                                                                                                                                                                                                ).or(
                                                                                                                                                                                                  type(
                                                                                                                                                                                                    {
                                                                                                                                                                                                      'id?':
                                                                                                                                                                                                        EventIdSchemaSchema,
                                                                                                                                                                                                      'type?':
                                                                                                                                                                                                        type(
                                                                                                                                                                                                          EventTypeSchemaSchema,
                                                                                                                                                                                                        ).and(
                                                                                                                                                                                                          "'subscription'",
                                                                                                                                                                                                        ),
                                                                                                                                                                                                      'op?':
                                                                                                                                                                                                        "'update'",
                                                                                                                                                                                                      'stream_id?':
                                                                                                                                                                                                        type(
                                                                                                                                                                                                          'number.integer',
                                                                                                                                                                                                        ).describe(
                                                                                                                                                                                                          'The ID of the channel whose subscription details have changed.\n',
                                                                                                                                                                                                        ),
                                                                                                                                                                                                      'property?':
                                                                                                                                                                                                        type(
                                                                                                                                                                                                          'string',
                                                                                                                                                                                                        ).describe(
                                                                                                                                                                                                          'The property of the subscription which has changed. For details on the\nvarious subscription properties that a user can change, see\n[POST /users/me/subscriptions/properties](/api/update-subscription-settings).\n\nClients should generally handle an unknown property received here without\ncrashing, since that will naturally happen when connecting to a Zulip\nserver running a new version that adds a new subscription property.\n\n**Changes**: As of Zulip 6.0 (feature level 139), updates to the `is_muted`\nproperty or the deprecated `in_home_view` property will send two `subscription`\nupdate events, one for each property, to support clients fully migrating to\nuse the `is_muted` property. Prior to this feature level, updates to either\nproperty only sent one event with the deprecated `in_home_view` property.\n',
                                                                                                                                                                                                        ),
                                                                                                                                                                                                      'value?':
                                                                                                                                                                                                        type(
                                                                                                                                                                                                          'number.integer | boolean | string',
                                                                                                                                                                                                        ).describe(
                                                                                                                                                                                                          'The new value of the changed property.\n',
                                                                                                                                                                                                        ),
                                                                                                                                                                                                      '+': 'reject',
                                                                                                                                                                                                    },
                                                                                                                                                                                                  ).describe(
                                                                                                                                                                                                    "Event sent to a user's clients when a property of the user's\nsubscription to a channel has been updated. This event is used\nonly for personal properties like `is_muted` or `pin_to_top`.\nSee the [`stream op: update` event](/api/get-events#stream-update)\nfor updates to global properties of a channel.\n",
                                                                                                                                                                                                  ),
                                                                                                                                                                                                ),
                                                                                                                                                                                              ).or(
                                                                                                                                                                                                type(
                                                                                                                                                                                                  {
                                                                                                                                                                                                    'id?':
                                                                                                                                                                                                      EventIdSchemaSchema,
                                                                                                                                                                                                    'type?':
                                                                                                                                                                                                      type(
                                                                                                                                                                                                        EventTypeSchemaSchema,
                                                                                                                                                                                                      ).and(
                                                                                                                                                                                                        "'subscription'",
                                                                                                                                                                                                      ),
                                                                                                                                                                                                    'op?':
                                                                                                                                                                                                      "'peer_add'",
                                                                                                                                                                                                    'stream_ids?':
                                                                                                                                                                                                      type(
                                                                                                                                                                                                        'number.integer[]',
                                                                                                                                                                                                      ).describe(
                                                                                                                                                                                                        'The IDs of channels that have new or updated subscriber data.\n\n**Changes**: New in Zulip 4.0 (feature level 35), replacing\nthe `stream_id` integer.\n',
                                                                                                                                                                                                      ),
                                                                                                                                                                                                    'user_ids?':
                                                                                                                                                                                                      type(
                                                                                                                                                                                                        'number.integer[]',
                                                                                                                                                                                                      ).describe(
                                                                                                                                                                                                        'The IDs of the users who are newly visible as subscribed to\nthe specified channels.\n\n**Changes**: New in Zulip 4.0 (feature level 35), replacing\nthe `user_id` integer.\n',
                                                                                                                                                                                                      ),
                                                                                                                                                                                                    '+': 'reject',
                                                                                                                                                                                                  },
                                                                                                                                                                                                ).describe(
                                                                                                                                                                                                  "Event sent when another user subscribes to a channel, or their\nsubscription is newly visible to the current user.\n\nWhen a user subscribes to a channel, the current user will receive this\nevent only if they [have permission to see the channel's subscriber\nlist](/help/channel-permissions). When the current user gains permission\nto see a given channel's subscriber list, they will receive this event\nfor the existing subscriptions to the channel.\n\n**Changes**: Prior to Zulip 8.0 (feature level 220), this event was\nincorrectly not sent to guest users when subscribers to web-public\nchannels and subscribed public channels changed.\n\nPrior to Zulip 8.0 (feature level 205), this event was not sent when\na user gained access to a channel due to their [role\nchanging](/help/user-roles).\n\nPrior to Zulip 6.0 (feature level 134), this event was not sent when a\nprivate channel was made public.\n\nIn Zulip 4.0 (feature level 35), the singular `user_id` and `stream_id`\nintegers included in this event were replaced with plural `user_ids` and\n`stream_ids` integer arrays.\n\nIn Zulip 3.0 (feature level 19), the `stream_id` field was added to\nidentify the channel the user subscribed to, replacing the `name` field.\n",
                                                                                                                                                                                                ),
                                                                                                                                                                                              ),
                                                                                                                                                                                            ).or(
                                                                                                                                                                                              type(
                                                                                                                                                                                                {
                                                                                                                                                                                                  'id?':
                                                                                                                                                                                                    EventIdSchemaSchema,
                                                                                                                                                                                                  'type?':
                                                                                                                                                                                                    type(
                                                                                                                                                                                                      EventTypeSchemaSchema,
                                                                                                                                                                                                    ).and(
                                                                                                                                                                                                      "'subscription'",
                                                                                                                                                                                                    ),
                                                                                                                                                                                                  'op?':
                                                                                                                                                                                                    "'peer_remove'",
                                                                                                                                                                                                  'stream_ids?':
                                                                                                                                                                                                    type(
                                                                                                                                                                                                      'number.integer[]',
                                                                                                                                                                                                    ).describe(
                                                                                                                                                                                                      'The IDs of the channels from which the users have been\nunsubscribed from.\n\nWhen a user is deactivated, the server will send this event\nremoving the user\'s subscriptions before the `realm_user` event\nfor the user\'s deactivation.\n\n**Changes**: Before Zulip 12.0 (feature level 428), this event\nwas incorrectly not sent when deactivating a user subscribed to\narchived channels. Clients supporting older server versions and\nmaintaining peer subscriber data need to remove all channel\nsubscriptions for a user when processing the `realm_user` event\nwith `op="remove"`.\n\n**Changes**: Before Zulip 10.0 (feature level 377), this event\nwas not sent on user deactivation.\n\n**Changes**: New in Zulip 4.0 (feature level 35), replacing\nthe `stream_id` integer.\n',
                                                                                                                                                                                                    ),
                                                                                                                                                                                                  'user_ids?':
                                                                                                                                                                                                    type(
                                                                                                                                                                                                      'number.integer[]',
                                                                                                                                                                                                    ).describe(
                                                                                                                                                                                                      'The IDs of the users who have been unsubscribed.\n\n**Changes**: New in Zulip 4.0 (feature level 35), replacing\nthe `user_id` integer.\n',
                                                                                                                                                                                                    ),
                                                                                                                                                                                                  '+': 'reject',
                                                                                                                                                                                                },
                                                                                                                                                                                              ).describe(
                                                                                                                                                                                                'Event sent to other users when users have been unsubscribed\nfrom channels. Sent to all users if the channel is public or to only\nthe existing subscribers if the channel is private.\n\n**Changes**: Prior to Zulip 8.0 (feature level 220), this event was\nincorrectly not sent to guest users when subscribers to web-public\nchannels and subscribed public channels changed.\n\nIn Zulip 4.0 (feature level 35), the singular `user_id` and\n`stream_id` integers included in this event were replaced\nwith plural `user_ids` and `stream_ids` integer arrays.\n\nIn Zulip 3.0 (feature level 19), the `stream_id` field was\nadded to identify the channel the user unsubscribed from,\nreplacing the `name` field.\n',
                                                                                                                                                                                              ),
                                                                                                                                                                                            ),
                                                                                                                                                                                          ).or(
                                                                                                                                                                                            type(
                                                                                                                                                                                              {
                                                                                                                                                                                                'id?':
                                                                                                                                                                                                  EventIdSchemaSchema,
                                                                                                                                                                                                'type?':
                                                                                                                                                                                                  type(
                                                                                                                                                                                                    EventTypeSchemaSchema,
                                                                                                                                                                                                  ).and(
                                                                                                                                                                                                    "'message'",
                                                                                                                                                                                                  ),
                                                                                                                                                                                                'message?':
                                                                                                                                                                                                  MessagesEventSchema,
                                                                                                                                                                                                'flags?':
                                                                                                                                                                                                  type(
                                                                                                                                                                                                    'string[]',
                                                                                                                                                                                                  ).describe(
                                                                                                                                                                                                    "The user's [message flags][message-flags] for the message.\n\nClients should inspect the flags field rather than assuming that\nnew messages are unread; [muted users](/api/mute-user), messages\nsent by the current user, and more subtle scenarios can result\nin a new message that the server has already marked as read for\nthe user.\n\n**Changes**: In Zulip 8.0 (feature level 224), the `wildcard_mentioned`\nflag was deprecated in favor of the `stream_wildcard_mentioned` and\n`topic_wildcard_mentioned` flags. The `wildcard_mentioned` flag exists\nfor backwards compatibility with older clients and equals\n`stream_wildcard_mentioned || topic_wildcard_mentioned`. Clients\nsupporting older server versions should treat this field as a previous\nname for the `stream_wildcard_mentioned` flag as topic wildcard mentions\nwere not available prior to this feature level.\n\n[message-flags]: /api/update-message-flags#available-flags\n",
                                                                                                                                                                                                  ),
                                                                                                                                                                                                'local_message_id?':
                                                                                                                                                                                                  type(
                                                                                                                                                                                                    'string',
                                                                                                                                                                                                  ).describe(
                                                                                                                                                                                                    'For clients supporting\n[local echo](https://zulip.readthedocs.io/en/latest/subsystems/sending-messages.html#local-echo).\nOnly present if [`local_id`](/api/send-message#parameter-local_id) and\n[`queue_id`](/api/send-message#parameter-queue_id) were passed by the\nclient when the message was sent to the server.\n\nThe same unique string-format identifier chosen by the client to identify\nthe locally echoed message (which was the value passed as the `local_id`\nparameter). This lets the client know unambiguously that it should\nreplace the locally echoed message, rather than adding this new message\n(which would be correct if the user had sent the new message from another\ndevice).\n',
                                                                                                                                                                                                  ),
                                                                                                                                                                                                '+': 'reject',
                                                                                                                                                                                              },
                                                                                                                                                                                            ).describe(
                                                                                                                                                                                              'Event type for messages.\n\n**Changes**: In Zulip 3.1 (feature level 26), the\n`sender_short_name` field was removed from message\nobjects.\n',
                                                                                                                                                                                            ),
                                                                                                                                                                                          ),
                                                                                                                                                                                        ).or(
                                                                                                                                                                                          type(
                                                                                                                                                                                            {
                                                                                                                                                                                              'id?':
                                                                                                                                                                                                EventIdSchemaSchema,
                                                                                                                                                                                              'type?':
                                                                                                                                                                                                type(
                                                                                                                                                                                                  EventTypeSchemaSchema,
                                                                                                                                                                                                ).and(
                                                                                                                                                                                                  "'has_zoom_token'",
                                                                                                                                                                                                ),
                                                                                                                                                                                              'value?':
                                                                                                                                                                                                type(
                                                                                                                                                                                                  'boolean',
                                                                                                                                                                                                ).describe(
                                                                                                                                                                                                  'A boolean specifying whether the user has zoom\ntoken or not.\n',
                                                                                                                                                                                                ),
                                                                                                                                                                                              '+': 'reject',
                                                                                                                                                                                            },
                                                                                                                                                                                          ).describe(
                                                                                                                                                                                            "Event sent to a user's clients when the user completes the OAuth flow\nfor the [Zoom integration](/help/configure-call-provider). Clients need\nto know whether initiating Zoom OAuth is required before creating a Zoom\ncall.\n",
                                                                                                                                                                                          ),
                                                                                                                                                                                        ),
                                                                                                                                                                                      ).or(
                                                                                                                                                                                        type(
                                                                                                                                                                                          {
                                                                                                                                                                                            'id?':
                                                                                                                                                                                              EventIdSchemaSchema,
                                                                                                                                                                                            'type?':
                                                                                                                                                                                              type(
                                                                                                                                                                                                EventTypeSchemaSchema,
                                                                                                                                                                                              ).and(
                                                                                                                                                                                                "'has_webex_token'",
                                                                                                                                                                                              ),
                                                                                                                                                                                            'value?':
                                                                                                                                                                                              type(
                                                                                                                                                                                                'boolean',
                                                                                                                                                                                              ).describe(
                                                                                                                                                                                                'A boolean specifying whether the user has a Webex access token.\n',
                                                                                                                                                                                              ),
                                                                                                                                                                                            '+': 'reject',
                                                                                                                                                                                          },
                                                                                                                                                                                        ).describe(
                                                                                                                                                                                          "Event sent to a user's clients when the user completes the OAuth flow for\nthe [Webex integration](/help/configure-call-provider). Clients need to\nknow whether initiating Webex OAuth flow is required before creating a\nWebex call.\n",
                                                                                                                                                                                        ),
                                                                                                                                                                                      ),
                                                                                                                                                                                    ).or(
                                                                                                                                                                                      type(
                                                                                                                                                                                        {
                                                                                                                                                                                          'id?':
                                                                                                                                                                                            EventIdSchemaSchema,
                                                                                                                                                                                          'type?':
                                                                                                                                                                                            type(
                                                                                                                                                                                              EventTypeSchemaSchema,
                                                                                                                                                                                            ).and(
                                                                                                                                                                                              "'has_google_meet_token'",
                                                                                                                                                                                            ),
                                                                                                                                                                                          'value?':
                                                                                                                                                                                            type(
                                                                                                                                                                                              'boolean',
                                                                                                                                                                                            ).describe(
                                                                                                                                                                                              'A boolean specifying whether the user has a Google Meet access token.\n',
                                                                                                                                                                                            ),
                                                                                                                                                                                          '+': 'reject',
                                                                                                                                                                                        },
                                                                                                                                                                                      ).describe(
                                                                                                                                                                                        "Event sent to a user's clients when the user completes the OAuth flow\nfor the [Google Meet integration](/help/configure-call-provider).\nClients need to know whether initiating Google Meet OAuth is required\nbefore creating a Google Meet call.\n\n**Changes**: New in Zulip 13.0 (feature level 514).\n",
                                                                                                                                                                                      ),
                                                                                                                                                                                    ),
                                                                                                                                                                                  ).or(
                                                                                                                                                                                    type(
                                                                                                                                                                                      {
                                                                                                                                                                                        'id?':
                                                                                                                                                                                          EventIdSchemaSchema,
                                                                                                                                                                                        'type?':
                                                                                                                                                                                          type(
                                                                                                                                                                                            EventTypeSchemaSchema,
                                                                                                                                                                                          ).and(
                                                                                                                                                                                            "'invites_changed'",
                                                                                                                                                                                          ),
                                                                                                                                                                                        '+': 'reject',
                                                                                                                                                                                      },
                                                                                                                                                                                    ).describe(
                                                                                                                                                                                      'A simple event sent when the set of invitations changes.\nThis event is sent to organization administrators and the creator of\nthe changed invitation; this tells clients they need to refetch\ndata from `GET /invites` if they are displaying UI containing active\ninvitations.\n\n**Changes**: Before Zulip 8.0 (feature level 209), this event was\nonly sent to organization administrators.\n',
                                                                                                                                                                                    ),
                                                                                                                                                                                  ),
                                                                                                                                                                                ).or(
                                                                                                                                                                                  type(
                                                                                                                                                                                    {
                                                                                                                                                                                      'id?':
                                                                                                                                                                                        EventIdSchemaSchema,
                                                                                                                                                                                      'type?':
                                                                                                                                                                                        type(
                                                                                                                                                                                          EventTypeSchemaSchema,
                                                                                                                                                                                        ).and(
                                                                                                                                                                                          "'realm_user'",
                                                                                                                                                                                        ),
                                                                                                                                                                                      'op?':
                                                                                                                                                                                        "'add'",
                                                                                                                                                                                      'person?':
                                                                                                                                                                                        UserSchema,
                                                                                                                                                                                      '+': 'reject',
                                                                                                                                                                                    },
                                                                                                                                                                                  ).describe(
                                                                                                                                                                                    'Event sent to all users in a Zulip organization when a new\nuser joins or when a guest user gains access to a user.\nProcessing this event is important to being able to display\nbasic details on other users given only their ID.\n\nIf the current user is a guest whose access to a newly created user\nis limited by a `can_access_all_users_group` policy, and the event\nqueue was registered with the `user_list_incomplete` client\ncapability, then the event queue will not receive an event for such\na new user. If a newly created user is inaccessible to the current\nuser via such a policy, but the client lacks `user_list_incomplete`\nclient capability, then this event will be delivered to the queue,\nwith an "Unknown user" object with the usual format but placeholder\ndata whose only variable content is the user ID.\n\n**Changes**: Before Zulip 8.0 (feature level 232), the\n`user_list_incomplete` client capability did not exist, and so all\nclients whose access to a new user was prevented by\n`can_access_all_users_group` policy would receive a fake "Unknown\nuser" event for such a user.\n\nStarting with Zulip 8.0 (feature level 228),\nthis event is also sent when a guest user gains access to\na user.\n',
                                                                                                                                                                                  ),
                                                                                                                                                                                ),
                                                                                                                                                                              ).or(
                                                                                                                                                                                type(
                                                                                                                                                                                  {
                                                                                                                                                                                    'id?':
                                                                                                                                                                                      EventIdSchemaSchema,
                                                                                                                                                                                    'type?':
                                                                                                                                                                                      type(
                                                                                                                                                                                        EventTypeSchemaSchema,
                                                                                                                                                                                      ).and(
                                                                                                                                                                                        "'realm_user'",
                                                                                                                                                                                      ),
                                                                                                                                                                                    'op?':
                                                                                                                                                                                      "'remove'",
                                                                                                                                                                                    'person?':
                                                                                                                                                                                      type(
                                                                                                                                                                                        {
                                                                                                                                                                                          'user_id?':
                                                                                                                                                                                            type(
                                                                                                                                                                                              'number.integer',
                                                                                                                                                                                            ).describe(
                                                                                                                                                                                              'The ID of the deactivated user.\n',
                                                                                                                                                                                            ),
                                                                                                                                                                                          'full_name?':
                                                                                                                                                                                            type(
                                                                                                                                                                                              'string',
                                                                                                                                                                                            ).describe(
                                                                                                                                                                                              'The full name of the user.\n\n**Deprecated**: We expect to remove this field in the future.\n',
                                                                                                                                                                                            ),
                                                                                                                                                                                          '+': 'reject',
                                                                                                                                                                                        },
                                                                                                                                                                                      ).describe(
                                                                                                                                                                                        'Object containing details of the deactivated user.\n',
                                                                                                                                                                                      ),
                                                                                                                                                                                    '+': 'reject',
                                                                                                                                                                                  },
                                                                                                                                                                                ).describe(
                                                                                                                                                                                  'Event sent to guest users when they lose access to a user.\n\n**Changes**: As of Zulip 8.0 (feature level 228), this event is no\nlonger deprecated.\n\nIn Zulip 8.0 (feature level 222), this event was deprecated and no\nlonger sent to clients. Prior to this feature level, it was sent to all\nusers in a Zulip organization when a user was deactivated.\n',
                                                                                                                                                                                ),
                                                                                                                                                                              ),
                                                                                                                                                                            ).or(
                                                                                                                                                                              type(
                                                                                                                                                                                {
                                                                                                                                                                                  'id?':
                                                                                                                                                                                    EventIdSchemaSchema,
                                                                                                                                                                                  'type?':
                                                                                                                                                                                    type(
                                                                                                                                                                                      EventTypeSchemaSchema,
                                                                                                                                                                                    ).and(
                                                                                                                                                                                      "'presence'",
                                                                                                                                                                                    ),
                                                                                                                                                                                  'presences?':
                                                                                                                                                                                    type(
                                                                                                                                                                                      {
                                                                                                                                                                                        '[string]':
                                                                                                                                                                                          ModernPresenceFormatSchema,
                                                                                                                                                                                      },
                                                                                                                                                                                    ).describe(
                                                                                                                                                                                      'Only present for clients that support the `simplified_presence_events`\n[client capability](/api/register-queue#parameter-client_capabilities).\n\nA dictionary mapping user IDs to the presence data (modern\nformat) for the modified user(s). Clients should support\nupdating multiple users in a single event.\n\n**Changes**: New in Zulip 11.0 (feature level 419).\n',
                                                                                                                                                                                    ),
                                                                                                                                                                                  'user_id?':
                                                                                                                                                                                    type(
                                                                                                                                                                                      'number.integer',
                                                                                                                                                                                    ).describe(
                                                                                                                                                                                      'Not present for clients that support the `simplified_presence_events`\n[client capability](/api/register-queue#parameter-client_capabilities).\n\nThe ID of the modified user.\n',
                                                                                                                                                                                    ),
                                                                                                                                                                                  'email?':
                                                                                                                                                                                    type(
                                                                                                                                                                                      'string',
                                                                                                                                                                                    ).describe(
                                                                                                                                                                                      'Not present for clients that support the `simplified_presence_events`\n[client capability](/api/register-queue#parameter-client_capabilities).\n\nThe Zulip API email of the user.\n\n**Deprecated**: This field will be removed in a future\nrelease as it is redundant with the `user_id`.\n',
                                                                                                                                                                                    ),
                                                                                                                                                                                  'server_timestamp?':
                                                                                                                                                                                    type(
                                                                                                                                                                                      'number',
                                                                                                                                                                                    ).describe(
                                                                                                                                                                                      "Not present for clients that support the `simplified_presence_events`\n[client capability](/api/register-queue#parameter-client_capabilities).\n\nThe timestamp of when the Zulip server received the user's\npresence as a UNIX timestamp.\n",
                                                                                                                                                                                    ),
                                                                                                                                                                                  'presence?':
                                                                                                                                                                                    type(
                                                                                                                                                                                      {
                                                                                                                                                                                        '[string]':
                                                                                                                                                                                          type(
                                                                                                                                                                                            {
                                                                                                                                                                                              'client?':
                                                                                                                                                                                                type(
                                                                                                                                                                                                  'string',
                                                                                                                                                                                                ).describe(
                                                                                                                                                                                                  'The client\'s platform name.\n\n**Changes**: Starting with Zulip 7.0 (feature level 178), this\nwill always be `"website"` as the server no longer stores which\nclient submitted presence updates.\n',
                                                                                                                                                                                                ),
                                                                                                                                                                                              'status?':
                                                                                                                                                                                                type(
                                                                                                                                                                                                  "'idle' | 'active'",
                                                                                                                                                                                                ).describe(
                                                                                                                                                                                                  'The status of the user on this client. Will be either `idle`\nor `active`.\n',
                                                                                                                                                                                                ),
                                                                                                                                                                                              'timestamp?':
                                                                                                                                                                                                type(
                                                                                                                                                                                                  'number.integer',
                                                                                                                                                                                                ).describe(
                                                                                                                                                                                                  "The UNIX timestamp of when this client sent the user's presence\nto the server with the precision of a second.\n",
                                                                                                                                                                                                ),
                                                                                                                                                                                              'pushable?':
                                                                                                                                                                                                type(
                                                                                                                                                                                                  'boolean',
                                                                                                                                                                                                ).describe(
                                                                                                                                                                                                  'Whether the client is capable of showing mobile/push notifications\nto the user.\n\n**Changes**: Starting with Zulip 7.0 (feature level 178), this\nwill always be `false` as the server no longer stores which\nclient submitted presence updates.\n',
                                                                                                                                                                                                ),
                                                                                                                                                                                              '+': 'reject',
                                                                                                                                                                                            },
                                                                                                                                                                                          ).describe(
                                                                                                                                                                                            '`{client_name}`: Object containing the details of the user\'s\npresence.\n\n**Changes**: Starting with Zulip 7.0 (feature level 178), this\nwill always be `"website"` as the server no longer stores which\nclient submitted presence updates.\n\nPreviously, the object key was the client\'s platform name, for\nexample `website` or `ZulipDesktop`.\n',
                                                                                                                                                                                          ),
                                                                                                                                                                                      },
                                                                                                                                                                                    ).describe(
                                                                                                                                                                                      'Not present for clients that support the `simplified_presence_events`\n[client capability](/api/register-queue#parameter-client_capabilities).\n\nObject containing the presence data (legacy format) of the modified\nuser.\n',
                                                                                                                                                                                    ),
                                                                                                                                                                                  '+': 'reject',
                                                                                                                                                                                },
                                                                                                                                                                              ).describe(
                                                                                                                                                                                "Event sent to all users in an organization when a user comes back\nonline after being offline for a while.\n\nIn addition to handling these events, a client that wants to\nmaintain presence data must poll the [main presence\nendpoint](https://zulip.com/api/get-presence). Most updates to\npresence data, refreshing the timestamps of users who are already\nonline, do not appear in the event queue. This design is an\noptimization by allowing those updates to be batched up, because\nthere is no urgency in the information that an already-online user\nis still online.\n\nThese events are provided because when a user transitions from\noffline to online, that is information the client may want to show\npromptly in the UI to avoid showing a confusing state (for example,\nif the newly-online user sends a message or otherwise demonstrates\nthey're online).\n\nIf the client supports the `simplified_presence_events` [client\ncapability](/api/register-queue#parameter-client_capabilities),\nthese events will include the `presences` field, which provides the\nmodified user's presence data in the modern format. Clients are\nstrongly encouraged to implement this client capability, as legacy\nformat support will be removed in a future release.\n\nIf the `CAN_ACCESS_ALL_USERS_GROUP_LIMITS_PRESENCE` server-level\nsetting is set to `true`, then the event is only sent to users\nwho can access the user who came back online.\n\n**Changes**: Prior to Zulip 11.0 (feature level 419), the\n`simplified_presence_events` client capability did not exist.\nTherefore, all events were in the legacy format, and did not\ninclude the `presences` field.\n\nPrior to Zulip 8.0 (feature level 228), this event was sent to all\nusers in the organization.\n",
                                                                                                                                                                              ),
                                                                                                                                                                            ),
                                                                                                                                                                          ).or(
                                                                                                                                                                            type(
                                                                                                                                                                              {
                                                                                                                                                                                'id?':
                                                                                                                                                                                  EventIdSchemaSchema,
                                                                                                                                                                                'type?':
                                                                                                                                                                                  type(
                                                                                                                                                                                    EventTypeSchemaSchema,
                                                                                                                                                                                  ).and(
                                                                                                                                                                                    "'stream'",
                                                                                                                                                                                  ),
                                                                                                                                                                                'op?':
                                                                                                                                                                                  "'create'",
                                                                                                                                                                                'streams?':
                                                                                                                                                                                  type(
                                                                                                                                                                                    BasicChannelSchema,
                                                                                                                                                                                  )
                                                                                                                                                                                    .array()
                                                                                                                                                                                    .describe(
                                                                                                                                                                                      'Array of objects, each containing\ndetails about the newly added channel(s).\n',
                                                                                                                                                                                    ),
                                                                                                                                                                                '+': 'reject',
                                                                                                                                                                              },
                                                                                                                                                                            ).describe(
                                                                                                                                                                              'Event sent when a new channel is created to users who can see\nthe new channel exists (for private channels, only subscribers and\norganization administrators will receive this event).\n\nThis event is also sent when a user gains access to a channel they\npreviously [could not access](/help/channel-permissions), such as\nwhen their [role](/help/user-roles) changes, a\nprivate channel is made public, or a guest user is subscribed\nto a public (or private) channel.\n\nThis event is also sent when a channel is unarchived but only\nto clients that did not declare the `archived_channels` [client\ncapability][client-capabilities].\n\nNote that organization administrators who are not subscribed will\nnot be able to see content on the channel; just that it exists.\n\n**Changes**: Prior to Zulip 11.0 (feature level 378), this\nevent was sent to all the users who could see the channel when it\nwas unarchived.\n\nPrior to Zulip 8.0 (feature level 220), this event was incorrectly\nnot sent to guest users a web-public channel was created.\n\nPrior to Zulip 8.0 (feature level 205), this event was not sent\nwhen a user gained access to a channel due to their role changing.\n\nPrior to Zulip 8.0 (feature level 192), this event was not sent\nwhen guest users gained access to a public channel by being\nsubscribed.\n\nPrior to Zulip 6.0 (feature level 134), this event was not sent\nwhen a private channel was made public.\n',
                                                                                                                                                                            ),
                                                                                                                                                                          ),
                                                                                                                                                                        ).or(
                                                                                                                                                                          type(
                                                                                                                                                                            {
                                                                                                                                                                              'id?':
                                                                                                                                                                                EventIdSchemaSchema,
                                                                                                                                                                              'type?':
                                                                                                                                                                                type(
                                                                                                                                                                                  EventTypeSchemaSchema,
                                                                                                                                                                                ).and(
                                                                                                                                                                                  "'stream'",
                                                                                                                                                                                ),
                                                                                                                                                                              'op?':
                                                                                                                                                                                "'delete'",
                                                                                                                                                                              'streams?':
                                                                                                                                                                                type(
                                                                                                                                                                                  type(
                                                                                                                                                                                    {
                                                                                                                                                                                      'stream_id?':
                                                                                                                                                                                        type(
                                                                                                                                                                                          'number.integer',
                                                                                                                                                                                        ).describe(
                                                                                                                                                                                          'ID of the deleted channel.\n',
                                                                                                                                                                                        ),
                                                                                                                                                                                      '+': 'reject',
                                                                                                                                                                                    },
                                                                                                                                                                                  ),
                                                                                                                                                                                )
                                                                                                                                                                                  .array()
                                                                                                                                                                                  .describe(
                                                                                                                                                                                    'Array of objects, each containing ID of the channel that was deleted.\n\n**Changes**: **Deprecated** in Zulip 10.0 (feature level 343)\nand will be removed in a future release. Previously, these\nobjects additionally contained all the standard fields for a\nchannel object.\n',
                                                                                                                                                                                  ),
                                                                                                                                                                              'stream_ids?':
                                                                                                                                                                                type(
                                                                                                                                                                                  'number.integer[]',
                                                                                                                                                                                ).describe(
                                                                                                                                                                                  'Array containing the IDs of the channels that were deleted.\n\n**Changes**: New in Zulip 10.0 (feature level 343). Previously,\nthese IDs were available only via the legacy `streams` array.\n',
                                                                                                                                                                                ),
                                                                                                                                                                              '+': 'reject',
                                                                                                                                                                            },
                                                                                                                                                                          ).describe(
                                                                                                                                                                            'Event sent when a user loses access to a channel they previously\n[could access](/help/channel-permissions) because they are\nunsubscribed from a private channel or their [role](/help/user-roles)\nhas changed.\n\nThis event is also sent when a channel is archived but only\nto clients that did not declare the `archived_channels` [client\ncapability][client-capabilities].\n\n**Changes**: Prior to Zulip 11.0 (feature level 378), this\nevent was sent to all the users who could see the channel when it\nwas archived.\n\nPrior to Zulip 8.0 (feature level 205), this event was not sent\nwhen a user lost access to a channel due to their role changing.\n\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n',
                                                                                                                                                                          ),
                                                                                                                                                                        ),
                                                                                                                                                                      ).or(
                                                                                                                                                                        type(
                                                                                                                                                                          {
                                                                                                                                                                            'id?':
                                                                                                                                                                              EventIdSchemaSchema,
                                                                                                                                                                            'type?':
                                                                                                                                                                              type(
                                                                                                                                                                                EventTypeSchemaSchema,
                                                                                                                                                                              ).and(
                                                                                                                                                                                "'stream'",
                                                                                                                                                                              ),
                                                                                                                                                                            'op?':
                                                                                                                                                                              "'update'",
                                                                                                                                                                            'stream_id?':
                                                                                                                                                                              type(
                                                                                                                                                                                'number.integer',
                                                                                                                                                                              ).describe(
                                                                                                                                                                                'The ID of the channel whose details have changed.\n',
                                                                                                                                                                              ),
                                                                                                                                                                            'name?':
                                                                                                                                                                              type(
                                                                                                                                                                                'string',
                                                                                                                                                                              ).describe(
                                                                                                                                                                                'The name of the channel whose details have changed.\n',
                                                                                                                                                                              ),
                                                                                                                                                                            'property?':
                                                                                                                                                                              type(
                                                                                                                                                                                'string',
                                                                                                                                                                              ).describe(
                                                                                                                                                                                'The property of the channel which has changed. See\n[GET /streams](/api/get-streams#response) response for details\non the various properties of a channel.\n\nClients should handle an "unknown" property received here without\ncrashing, since that can happen when connecting to a server running a\nnewer version of Zulip with new features.\n',
                                                                                                                                                                              ),
                                                                                                                                                                            'value?':
                                                                                                                                                                              type(
                                                                                                                                                                                type(
                                                                                                                                                                                  type(
                                                                                                                                                                                    type(
                                                                                                                                                                                      {
                                                                                                                                                                                        'direct_members?':
                                                                                                                                                                                          type(
                                                                                                                                                                                            'number.integer[]',
                                                                                                                                                                                          ).describe(
                                                                                                                                                                                            'The list of IDs of individual users in the collection of users with this permission.\n',
                                                                                                                                                                                          ),
                                                                                                                                                                                        'direct_subgroups?':
                                                                                                                                                                                          type(
                                                                                                                                                                                            'number.integer[]',
                                                                                                                                                                                          ).describe(
                                                                                                                                                                                            'The list of IDs of the groups in the collection of users with this permission.\n',
                                                                                                                                                                                          ),
                                                                                                                                                                                        '+': 'reject',
                                                                                                                                                                                      },
                                                                                                                                                                                    ).describe(
                                                                                                                                                                                      'If an object, it will be a [group-setting value][setting-values] with these fields:\n\n[setting-values]: /api/group-setting-values\n',
                                                                                                                                                                                    ),
                                                                                                                                                                                  ).or(
                                                                                                                                                                                    'number.integer',
                                                                                                                                                                                  ),
                                                                                                                                                                                ).or(
                                                                                                                                                                                  'boolean',
                                                                                                                                                                                ),
                                                                                                                                                                              )
                                                                                                                                                                                .or(
                                                                                                                                                                                  'string | null',
                                                                                                                                                                                )
                                                                                                                                                                                .describe(
                                                                                                                                                                                  'The new value of the changed property.\n\n**Changes**: Starting with Zulip 11.0 (feature level 389),\nthis value can be `null` when a channel is removed from the folder.\n\nStarting with Zulip 10.0 (feature level 320), this\nfield can be an object for `can_remove_subscribers_group` property,\nwhich is a [group-setting value][setting-values], when the setting\nis set to a combination of users and groups.\n\n[setting-values]: /api/group-setting-values\n',
                                                                                                                                                                                ),
                                                                                                                                                                            'rendered_description?':
                                                                                                                                                                              type(
                                                                                                                                                                                'string',
                                                                                                                                                                              ).describe(
                                                                                                                                                                                "Note: Only present if the changed property was `description`.\n\nThe short description of the channel rendered as HTML, intended to\nbe used when displaying the channel description in a UI.\n\nOne should use the standard Zulip rendered_markdown CSS when\ndisplaying this content so that emoji, LaTeX, and other syntax\nwork correctly. And any client-side security logic for\nuser-generated message content should be applied when displaying\nthis HTML as though it were the body of a Zulip message.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n",
                                                                                                                                                                              ),
                                                                                                                                                                            'history_public_to_subscribers?':
                                                                                                                                                                              type(
                                                                                                                                                                                'boolean',
                                                                                                                                                                              ).describe(
                                                                                                                                                                                'Note: Only present if the changed property was `invite_only`.\n\nWhether the history of the channel is public to its subscribers.\n\nCurrently always true for public channels (i.e. `"invite_only": false` implies\n`"history_public_to_subscribers": true`), but clients should not make that\nassumption, as we may change that behavior in the future.\n',
                                                                                                                                                                              ),
                                                                                                                                                                            'is_web_public?':
                                                                                                                                                                              type(
                                                                                                                                                                                'boolean',
                                                                                                                                                                              ).describe(
                                                                                                                                                                                "Note: Only present if the changed property was `invite_only`.\n\nWhether the channel's history is now readable by web-public spectators.\n\n**Changes**: New in Zulip 5.0 (feature level 71).\n",
                                                                                                                                                                              ),
                                                                                                                                                                            '+': 'reject',
                                                                                                                                                                          },
                                                                                                                                                                        ).describe(
                                                                                                                                                                          'Event sent to all users who can see that a channel exists\nwhen a property of that channel changes. See\n[GET /streams](/api/get-streams#response) response\nfor details on the various properties of a channel.\n\nThis event is also sent when archiving or unarchiving a\nchannel to all the users who can see that channel exists\nbut only to the clients that declared the `archived_channels`\n[client capability][client-capabilities].\n\n**Changes**: Prior to Zulip 11.0 (feature level 378),\nthis event was never sent when archiving or unarchiving\na channel.\n\nBefore Zulip 9.0 (feature level 256), this event was never\nsent when the `first_message_id` property of a channel was\nupdated because the oldest message that had been sent to it\nchanged.\n\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n',
                                                                                                                                                                        ),
                                                                                                                                                                      ),
                                                                                                                                                                    ).or(
                                                                                                                                                                      type(
                                                                                                                                                                        EmojiReactionEventSchema,
                                                                                                                                                                      )
                                                                                                                                                                        .and(
                                                                                                                                                                          type(
                                                                                                                                                                            {
                                                                                                                                                                              'id?':
                                                                                                                                                                                EventIdSchemaSchema,
                                                                                                                                                                              'type?':
                                                                                                                                                                                type(
                                                                                                                                                                                  EventTypeSchemaSchema,
                                                                                                                                                                                ).and(
                                                                                                                                                                                  "'reaction'",
                                                                                                                                                                                ),
                                                                                                                                                                              'op?':
                                                                                                                                                                                "'add'",
                                                                                                                                                                              'message_id?':
                                                                                                                                                                                type(
                                                                                                                                                                                  'number.integer',
                                                                                                                                                                                ).describe(
                                                                                                                                                                                  'The ID of the message to which a reaction was\nadded.\n',
                                                                                                                                                                                ),
                                                                                                                                                                              'emoji_code?':
                                                                                                                                                                                'unknown',
                                                                                                                                                                              'emoji_name?':
                                                                                                                                                                                'unknown',
                                                                                                                                                                              'reaction_type?':
                                                                                                                                                                                'unknown',
                                                                                                                                                                              'user_id?':
                                                                                                                                                                                'unknown',
                                                                                                                                                                              '+': 'reject',
                                                                                                                                                                            },
                                                                                                                                                                          ),
                                                                                                                                                                        )
                                                                                                                                                                        .describe(
                                                                                                                                                                          'Event sent when a reaction is added to a message.\nSent to all users who were recipients of the message.\n',
                                                                                                                                                                        ),
                                                                                                                                                                    ),
                                                                                                                                                                  ).or(
                                                                                                                                                                    type(
                                                                                                                                                                      EmojiReactionEventSchema,
                                                                                                                                                                    )
                                                                                                                                                                      .and(
                                                                                                                                                                        type(
                                                                                                                                                                          {
                                                                                                                                                                            'id?':
                                                                                                                                                                              EventIdSchemaSchema,
                                                                                                                                                                            'type?':
                                                                                                                                                                              type(
                                                                                                                                                                                EventTypeSchemaSchema,
                                                                                                                                                                              ).and(
                                                                                                                                                                                "'reaction'",
                                                                                                                                                                              ),
                                                                                                                                                                            'op?':
                                                                                                                                                                              "'remove'",
                                                                                                                                                                            'message_id?':
                                                                                                                                                                              type(
                                                                                                                                                                                'number.integer',
                                                                                                                                                                              ).describe(
                                                                                                                                                                                'The ID of the message from which the reaction was\nremoved.\n',
                                                                                                                                                                              ),
                                                                                                                                                                            'emoji_code?':
                                                                                                                                                                              'unknown',
                                                                                                                                                                            'emoji_name?':
                                                                                                                                                                              'unknown',
                                                                                                                                                                            'reaction_type?':
                                                                                                                                                                              'unknown',
                                                                                                                                                                            'user_id?':
                                                                                                                                                                              'unknown',
                                                                                                                                                                            '+': 'reject',
                                                                                                                                                                          },
                                                                                                                                                                        ),
                                                                                                                                                                      )
                                                                                                                                                                      .describe(
                                                                                                                                                                        'Event sent when a reaction is removed from a message.\nSent to all users who were recipients of the message.\n',
                                                                                                                                                                      ),
                                                                                                                                                                  ),
                                                                                                                                                                ).or(
                                                                                                                                                                  type(
                                                                                                                                                                    {
                                                                                                                                                                      'id?':
                                                                                                                                                                        EventIdSchemaSchema,
                                                                                                                                                                      'type?':
                                                                                                                                                                        type(
                                                                                                                                                                          EventTypeSchemaSchema,
                                                                                                                                                                        ).and(
                                                                                                                                                                          "'attachment'",
                                                                                                                                                                        ),
                                                                                                                                                                      'op?':
                                                                                                                                                                        "'add'",
                                                                                                                                                                      'attachment?':
                                                                                                                                                                        AttachmentSchema,
                                                                                                                                                                      'upload_space_used?':
                                                                                                                                                                        type(
                                                                                                                                                                          'number.integer',
                                                                                                                                                                        ).describe(
                                                                                                                                                                          'The total size of all files uploaded by in the organization,\nin bytes.\n',
                                                                                                                                                                        ),
                                                                                                                                                                      '+': 'reject',
                                                                                                                                                                    },
                                                                                                                                                                  ).describe(
                                                                                                                                                                    "Event sent to a user's clients when the user uploads a new file\nin a Zulip message. Useful to implement live update in UI showing all files\nthe current user has uploaded.\n",
                                                                                                                                                                  ),
                                                                                                                                                                ),
                                                                                                                                                              ).or(
                                                                                                                                                                type(
                                                                                                                                                                  {
                                                                                                                                                                    'id?':
                                                                                                                                                                      EventIdSchemaSchema,
                                                                                                                                                                    'type?':
                                                                                                                                                                      type(
                                                                                                                                                                        EventTypeSchemaSchema,
                                                                                                                                                                      ).and(
                                                                                                                                                                        "'attachment'",
                                                                                                                                                                      ),
                                                                                                                                                                    'op?':
                                                                                                                                                                      "'update'",
                                                                                                                                                                    'attachment?':
                                                                                                                                                                      AttachmentSchema,
                                                                                                                                                                    'upload_space_used?':
                                                                                                                                                                      type(
                                                                                                                                                                        'number.integer',
                                                                                                                                                                      ).describe(
                                                                                                                                                                        'The total size of all files uploaded by in the organization,\nin bytes.\n',
                                                                                                                                                                      ),
                                                                                                                                                                    '+': 'reject',
                                                                                                                                                                  },
                                                                                                                                                                ).describe(
                                                                                                                                                                  "Event sent to a user's clients when details of a file that user\nuploaded are changed. Most updates will be changes in the list of\nmessages that reference the uploaded file.\n",
                                                                                                                                                                ),
                                                                                                                                                              ),
                                                                                                                                                            ).or(
                                                                                                                                                              type(
                                                                                                                                                                {
                                                                                                                                                                  'id?':
                                                                                                                                                                    EventIdSchemaSchema,
                                                                                                                                                                  'type?':
                                                                                                                                                                    type(
                                                                                                                                                                      EventTypeSchemaSchema,
                                                                                                                                                                    ).and(
                                                                                                                                                                      "'attachment'",
                                                                                                                                                                    ),
                                                                                                                                                                  'op?':
                                                                                                                                                                    "'remove'",
                                                                                                                                                                  'attachment?':
                                                                                                                                                                    type(
                                                                                                                                                                      {
                                                                                                                                                                        'id?':
                                                                                                                                                                          type(
                                                                                                                                                                            'number.integer',
                                                                                                                                                                          ).describe(
                                                                                                                                                                            'The ID of the deleted attachment.\n',
                                                                                                                                                                          ),
                                                                                                                                                                        '+': 'reject',
                                                                                                                                                                      },
                                                                                                                                                                    ).describe(
                                                                                                                                                                      'Dictionary containing the ID of the deleted attachment.\n',
                                                                                                                                                                    ),
                                                                                                                                                                  'upload_space_used?':
                                                                                                                                                                    type(
                                                                                                                                                                      'number.integer',
                                                                                                                                                                    ).describe(
                                                                                                                                                                      'The total size of all files uploaded by in the organization,\nin bytes.\n',
                                                                                                                                                                    ),
                                                                                                                                                                  '+': 'reject',
                                                                                                                                                                },
                                                                                                                                                              ).describe(
                                                                                                                                                                "Event sent to a user's clients when the user deletes a file\nthey had uploaded. Useful primarily for UI showing all the files\nthe current user has uploaded.\n",
                                                                                                                                                              ),
                                                                                                                                                            ),
                                                                                                                                                          ).or(
                                                                                                                                                            type(
                                                                                                                                                              {
                                                                                                                                                                'id?':
                                                                                                                                                                  EventIdSchemaSchema,
                                                                                                                                                                'type?':
                                                                                                                                                                  type(
                                                                                                                                                                    EventTypeSchemaSchema,
                                                                                                                                                                  ).and(
                                                                                                                                                                    "'device'",
                                                                                                                                                                  ),
                                                                                                                                                                'op?':
                                                                                                                                                                  "'add'",
                                                                                                                                                                'device_id?':
                                                                                                                                                                  type(
                                                                                                                                                                    'number.integer',
                                                                                                                                                                  ).describe(
                                                                                                                                                                    'The ID of the new registered device.\n',
                                                                                                                                                                  ),
                                                                                                                                                                '+': 'reject',
                                                                                                                                                              },
                                                                                                                                                            ).describe(
                                                                                                                                                              "Event sent to a user's clients when they [register a device](/api/register-client-device).\n\nHelps clients to live-update the `devices` dictionary\nreturned in [`POST /register`](/api/register-queue) response.\n\n**Changes**: New in Zulip 12.0 (feature level 468).\n",
                                                                                                                                                            ),
                                                                                                                                                          ),
                                                                                                                                                        ).or(
                                                                                                                                                          type(
                                                                                                                                                            {
                                                                                                                                                              'id?':
                                                                                                                                                                EventIdSchemaSchema,
                                                                                                                                                              'type?':
                                                                                                                                                                type(
                                                                                                                                                                  EventTypeSchemaSchema,
                                                                                                                                                                ).and(
                                                                                                                                                                  "'device'",
                                                                                                                                                                ),
                                                                                                                                                              'op?':
                                                                                                                                                                "'remove'",
                                                                                                                                                              'device_id?':
                                                                                                                                                                type(
                                                                                                                                                                  'number.integer',
                                                                                                                                                                ).describe(
                                                                                                                                                                  'The ID of the device which deregistered.\n',
                                                                                                                                                                ),
                                                                                                                                                              '+': 'reject',
                                                                                                                                                            },
                                                                                                                                                          ).describe(
                                                                                                                                                            "Event sent to a user's clients when they deregister a device.\n\nHelps clients to live-update the `devices` dictionary\nreturned in [`POST /register`](/api/register-queue) response.\n\n**Changes**: New in Zulip 12.0 (feature level 468).\n",
                                                                                                                                                          ),
                                                                                                                                                        ),
                                                                                                                                                      ).or(
                                                                                                                                                        type(
                                                                                                                                                          {
                                                                                                                                                            'id?':
                                                                                                                                                              EventIdSchemaSchema,
                                                                                                                                                            'type?':
                                                                                                                                                              type(
                                                                                                                                                                EventTypeSchemaSchema,
                                                                                                                                                              ).and(
                                                                                                                                                                "'device'",
                                                                                                                                                              ),
                                                                                                                                                            'op?':
                                                                                                                                                              "'update'",
                                                                                                                                                            'device_id?':
                                                                                                                                                              type(
                                                                                                                                                                'number.integer',
                                                                                                                                                              ).describe(
                                                                                                                                                                'The ID of the registered device whose metadata changed.\n',
                                                                                                                                                              ),
                                                                                                                                                            'push_key_id?':
                                                                                                                                                              type(
                                                                                                                                                                'number.integer',
                                                                                                                                                              ).describe(
                                                                                                                                                                'ID to reference the encryption key used to encrypt\npush notifications sent to the device.\n',
                                                                                                                                                              ),
                                                                                                                                                            'push_token_id?':
                                                                                                                                                              type(
                                                                                                                                                                'string | null',
                                                                                                                                                              ).describe(
                                                                                                                                                                'ID to reference the token provided by FCM/APNs to the device,\nwhich is registered to the push bouncer service.\n\nA `null` value means the referenced token expired.\n',
                                                                                                                                                              ),
                                                                                                                                                            'pending_push_token_id?':
                                                                                                                                                              type(
                                                                                                                                                                'string | null',
                                                                                                                                                              ).describe(
                                                                                                                                                                'ID to reference the token provided by FCM/APNs to the device,\nwhose registration is in progress to the push bouncer service.\n\nA `null` value means the pending registration succeeded.\n',
                                                                                                                                                              ),
                                                                                                                                                            'push_token_last_updated_timestamp?':
                                                                                                                                                              type(
                                                                                                                                                                'number.integer',
                                                                                                                                                              ).describe(
                                                                                                                                                                'The UNIX timestamp for the last time when `pending_push_token_id`\nwas set to a new non-null value, in UTC seconds.\n',
                                                                                                                                                              ),
                                                                                                                                                            'push_registration_error_code?':
                                                                                                                                                              type(
                                                                                                                                                                'string | null',
                                                                                                                                                              ).describe(
                                                                                                                                                                'If the push registration failed, a [Zulip API error code](/api/rest-error-handling)\nindicating the type of failure that occurred.\n\nThe following error codes have recommended client behavior:\n\n- `"INVALID_BOUNCER_PUBLIC_KEY"` - Inform the user to update app.\n- `"REQUEST_EXPIRED` - Retry with a fresh payload.\n',
                                                                                                                                                              ),
                                                                                                                                                            '+': 'reject',
                                                                                                                                                          },
                                                                                                                                                        ).describe(
                                                                                                                                                          "Event sent to a user's clients when the metadata in the\n`devices` dictionary for the user changes.\n\nHelps clients to live-update the `devices` dictionary\nreturned in [`POST /register`](/api/register-queue) response.\n\nBesides `id`, `type`, `op`, and `device_id`, all other fields\nare optional. Only fields whose values needs to be updated are\nincluded in the event.\n\n**Changes**: New in Zulip 12.0 (feature level 468).\n",
                                                                                                                                                        ),
                                                                                                                                                      ),
                                                                                                                                                    ).or(
                                                                                                                                                      type(
                                                                                                                                                        {
                                                                                                                                                          'id?':
                                                                                                                                                            EventIdSchemaSchema,
                                                                                                                                                          'type?':
                                                                                                                                                            type(
                                                                                                                                                              EventTypeSchemaSchema,
                                                                                                                                                            ).and(
                                                                                                                                                              "'submessage'",
                                                                                                                                                            ),
                                                                                                                                                          'msg_type?':
                                                                                                                                                            type(
                                                                                                                                                              'string',
                                                                                                                                                            ).describe(
                                                                                                                                                              'The type of the message.\n',
                                                                                                                                                            ),
                                                                                                                                                          'content?':
                                                                                                                                                            type(
                                                                                                                                                              'string',
                                                                                                                                                            ).describe(
                                                                                                                                                              'The new content of the submessage.\n',
                                                                                                                                                            ),
                                                                                                                                                          'message_id?':
                                                                                                                                                            type(
                                                                                                                                                              'number.integer',
                                                                                                                                                            ).describe(
                                                                                                                                                              'The ID of the message to which the submessage has been added.\n',
                                                                                                                                                            ),
                                                                                                                                                          'sender_id?':
                                                                                                                                                            type(
                                                                                                                                                              'number.integer',
                                                                                                                                                            ).describe(
                                                                                                                                                              'The ID of the user who sent the message.\n',
                                                                                                                                                            ),
                                                                                                                                                          'submessage_id?':
                                                                                                                                                            type(
                                                                                                                                                              'number.integer',
                                                                                                                                                            ).describe(
                                                                                                                                                              'The ID of the submessage.\n',
                                                                                                                                                            ),
                                                                                                                                                          '+': 'reject',
                                                                                                                                                        },
                                                                                                                                                      ).describe(
                                                                                                                                                        'Event sent when a submessage is added to a message.\n\nSubmessages are an **experimental** API used for widgets such as the\n`/poll` widget in Zulip.\n',
                                                                                                                                                      ),
                                                                                                                                                    ),
                                                                                                                                                  ).or(
                                                                                                                                                    type(
                                                                                                                                                      {
                                                                                                                                                        'id?':
                                                                                                                                                          EventIdSchemaSchema,
                                                                                                                                                        'type?':
                                                                                                                                                          type(
                                                                                                                                                            EventTypeSchemaSchema,
                                                                                                                                                          ).and(
                                                                                                                                                            "'user_status'",
                                                                                                                                                          ),
                                                                                                                                                        'away?':
                                                                                                                                                          type(
                                                                                                                                                            'boolean',
                                                                                                                                                          ).describe(
                                                                                                                                                            'Whether the user has marked themself "away" with this status.\n\n**Changes**: Deprecated in Zulip 6.0 (feature level 148);\nstarting with that feature level, `away` is a legacy way to\naccess the user\'s `presence_enabled` setting, with\n`away = !presence_enabled`. To be removed in a future release.\n',
                                                                                                                                                          ),
                                                                                                                                                        'status_text?':
                                                                                                                                                          type(
                                                                                                                                                            'string',
                                                                                                                                                          ).describe(
                                                                                                                                                            'The text content of the status message.\n\nThis will be `""` for users who set a status without selecting\nor writing a message.\n',
                                                                                                                                                          ),
                                                                                                                                                        'emoji_name?':
                                                                                                                                                          type(
                                                                                                                                                            'string',
                                                                                                                                                          ).describe(
                                                                                                                                                            'The [emoji name](/api/update-status#parameter-emoji_name) for\nthe emoji the user selected for their new status.\n\nThis will be `""` for users who set a status without selecting\nan emoji.\n\n**Changes**: New in Zulip 5.0 (feature level 86).\n',
                                                                                                                                                          ),
                                                                                                                                                        'emoji_code?':
                                                                                                                                                          type(
                                                                                                                                                            'string',
                                                                                                                                                          ).describe(
                                                                                                                                                            'The [emoji code](/api/update-status#parameter-emoji_code) for\nthe emoji the user selected for their new status.\n\nThis will be `""` for users who set a status without selecting\nan emoji.\n\n**Changes**: New in Zulip 5.0 (feature level 86).\n',
                                                                                                                                                          ),
                                                                                                                                                        'reaction_type?':
                                                                                                                                                          type(
                                                                                                                                                            "'unicode_emoji' | 'realm_emoji' | 'zulip_extra_emoji'",
                                                                                                                                                          ).describe(
                                                                                                                                                            'The [emoji type](/api/update-status#parameter-reaction_type) for\nthe emoji the user selected for their new status.\n\nThis will be `""` for users who set a status without selecting\nan emoji.\n\n**Changes**: New in Zulip 5.0 (feature level 86).\n',
                                                                                                                                                          ),
                                                                                                                                                        'user_id?':
                                                                                                                                                          type(
                                                                                                                                                            'number.integer',
                                                                                                                                                          ).describe(
                                                                                                                                                            'The ID of the user whose status changed.\n',
                                                                                                                                                          ),
                                                                                                                                                        '+': 'reject',
                                                                                                                                                      },
                                                                                                                                                    ).describe(
                                                                                                                                                      'Event sent to all users who can access the modified\nuser when the status of a user changes.\n\n**Changes**: Prior to Zulip 8.0 (feature level 228),\nthis event was sent to all users in the organization.\n',
                                                                                                                                                    ),
                                                                                                                                                  ),
                                                                                                                                                ).or(
                                                                                                                                                  type(
                                                                                                                                                    {
                                                                                                                                                      'id?':
                                                                                                                                                        EventIdSchemaSchema,
                                                                                                                                                      'type?':
                                                                                                                                                        type(
                                                                                                                                                          EventTypeSchemaSchema,
                                                                                                                                                        ).and(
                                                                                                                                                          "'custom_profile_fields'",
                                                                                                                                                        ),
                                                                                                                                                      'fields?':
                                                                                                                                                        type(
                                                                                                                                                          CustomProfileFieldSchema,
                                                                                                                                                        )
                                                                                                                                                          .array()
                                                                                                                                                          .describe(
                                                                                                                                                            'An array of dictionaries where each dictionary contains\ndetails of a single new custom profile field for the Zulip\norganization.\n',
                                                                                                                                                          ),
                                                                                                                                                      '+': 'reject',
                                                                                                                                                    },
                                                                                                                                                  ).describe(
                                                                                                                                                    'Event sent to all users in a Zulip organization when new custom\nprofile field types are configured for that Zulip organization.\n',
                                                                                                                                                  ),
                                                                                                                                                ),
                                                                                                                                              ).or(
                                                                                                                                                type(
                                                                                                                                                  {
                                                                                                                                                    'id?':
                                                                                                                                                      EventIdSchemaSchema,
                                                                                                                                                    'type?':
                                                                                                                                                      type(
                                                                                                                                                        EventTypeSchemaSchema,
                                                                                                                                                      ).and(
                                                                                                                                                        "'default_stream_groups'",
                                                                                                                                                      ),
                                                                                                                                                    'default_stream_groups?':
                                                                                                                                                      type(
                                                                                                                                                        DefaultChannelGroupSchema,
                                                                                                                                                      )
                                                                                                                                                        .array()
                                                                                                                                                        .describe(
                                                                                                                                                          'An array of dictionaries where each dictionary\ncontains details about a single default channel group.\n',
                                                                                                                                                        ),
                                                                                                                                                    '+': 'reject',
                                                                                                                                                  },
                                                                                                                                                ).describe(
                                                                                                                                                  "Event sent to all users in a Zulip organization when an organization\nadministrator changes the organization's configured default channel groups.\n\nDefault channel groups are an **experimental** feature that is not yet\nstabilized.\n",
                                                                                                                                                ),
                                                                                                                                              ),
                                                                                                                                            ).or(
                                                                                                                                              type(
                                                                                                                                                {
                                                                                                                                                  'id?':
                                                                                                                                                    EventIdSchemaSchema,
                                                                                                                                                  'type?':
                                                                                                                                                    type(
                                                                                                                                                      EventTypeSchemaSchema,
                                                                                                                                                    ).and(
                                                                                                                                                      "'default_streams'",
                                                                                                                                                    ),
                                                                                                                                                  'default_streams?':
                                                                                                                                                    type(
                                                                                                                                                      'number.integer[]',
                                                                                                                                                    ).describe(
                                                                                                                                                      'An array of IDs of all the [default channels](/help/set-default-streams-for-new-users)\nin the organization.\n\n**Changes**: Before Zulip 10.0 (feature level 330),\nwe sent array of dictionaries where each dictionary\ncontained details about a single default stream for\nthe Zulip organization.\n',
                                                                                                                                                    ),
                                                                                                                                                  '+': 'reject',
                                                                                                                                                },
                                                                                                                                              ).describe(
                                                                                                                                                'Event sent to all users in a Zulip organization when the\ndefault channels in the organization are changed by an\norganization administrator.\n',
                                                                                                                                              ),
                                                                                                                                            ),
                                                                                                                                          ).or(
                                                                                                                                            type(
                                                                                                                                              {
                                                                                                                                                'id?':
                                                                                                                                                  EventIdSchemaSchema,
                                                                                                                                                'type?':
                                                                                                                                                  type(
                                                                                                                                                    EventTypeSchemaSchema,
                                                                                                                                                  ).and(
                                                                                                                                                    "'delete_message'",
                                                                                                                                                  ),
                                                                                                                                                'message_ids?':
                                                                                                                                                  type(
                                                                                                                                                    'number.integer[]',
                                                                                                                                                  ).describe(
                                                                                                                                                    'Only present for clients that support the `bulk_message_deletion`\n[client capability][client-capabilities].\n\nA sorted list containing the IDs of the newly deleted messages.\n\n**Changes**: Before Zulip 11.0 (feature level 393), this list was\nnot guaranteed to be sorted.\n\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n',
                                                                                                                                                  ),
                                                                                                                                                'message_id?':
                                                                                                                                                  type(
                                                                                                                                                    'number.integer',
                                                                                                                                                  ).describe(
                                                                                                                                                    'Only present for clients that do not support the `bulk_message_deletion`\n[client capability][client-capabilities].\n\nThe ID of the newly deleted message.\n\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n',
                                                                                                                                                  ),
                                                                                                                                                'message_type?':
                                                                                                                                                  type(
                                                                                                                                                    "'private' | 'stream'",
                                                                                                                                                  ).describe(
                                                                                                                                                    'The type of message. Either `"stream"` or `"private"`.\n',
                                                                                                                                                  ),
                                                                                                                                                'stream_id?':
                                                                                                                                                  type(
                                                                                                                                                    'number.integer',
                                                                                                                                                  ).describe(
                                                                                                                                                    'Only present if `message_type` is `"stream"`.\n\nThe ID of the channel to which the message was sent.\n',
                                                                                                                                                  ),
                                                                                                                                                'topic?':
                                                                                                                                                  type(
                                                                                                                                                    'string',
                                                                                                                                                  ).describe(
                                                                                                                                                    "Only present if `message_type` is `\"stream\"`.\n\nThe topic to which the message was sent.\n\nFor clients that don't support the `empty_topic_name` [client capability][client-capabilities],\nif the actual topic name was empty string, this field's value will instead\nbe the value of `realm_empty_topic_display_name` found in the\n[`POST /register`](/api/register-queue) response.\n\n**Changes**: Before 10.0 (feature level 334), `empty_topic_name`\nclient capability didn't exist and empty string as the topic name for\nchannel messages wasn't allowed.\n\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n",
                                                                                                                                                  ),
                                                                                                                                                '+': 'reject',
                                                                                                                                              },
                                                                                                                                            ).describe(
                                                                                                                                              "Event sent when a message has been deleted.\n\nSent to all users who currently are subscribed to the messages'\nrecipient. May also be sent to additional users who had access to\nthe deleted message, including, in particular, an administrator user\ndeleting messages in a channel that they are not subscribed to, but\nhave content access to. Clients can thus reliably remove the\nmessages from whatever view the administrator was using to delete\nthem.\n\nClients will receive an event of this type for message deletions\nthat the client itself initiated if and only if the user previously\nhad access to the deleted messages. (Some moderation actions, such\nas deleting all messages sent by a user, allow deleting DMs or\nprivate channel messages that the acting user cannot themselves\naccess. The user will not receive deletion events for such\ninaccessible messages).\n\nThis event is also sent when the user loses access to a message,\nsuch as when it is [moved to a channel][message-move-channel] that\nthe user does not [have permission to access][channel-access].\n\n**Changes**: Before Zulip 12.0 (feature level 457), an\nadministrator who initiated the deletion of messages that they did\nnot have permission to access could theoretically receive this event\nfor inaccessible messages. However, no Zulip feature actually\ngenerated events of that type.\n\nPrior to Zulip 12.0 (feature level 452) messages deleted via a\nmessage retention policy incorrectly failed to generate\n`delete_message` events.\n\nBefore Zulip 9.0 (feature level 274), this event was only sent to\nsubscribers of the message's recipient.\n\nBefore Zulip 5.0 (feature level 77), events\nfor direct messages contained additional `sender_id` and\n`recipient_id` fields.\n\n[message-move-channel]: /help/move-content-to-another-channel\n[channel-access]: /help/channel-permissions\n",
                                                                                                                                            ),
                                                                                                                                          ),
                                                                                                                                        ).or(
                                                                                                                                          type(
                                                                                                                                            {
                                                                                                                                              'id?':
                                                                                                                                                EventIdSchemaSchema,
                                                                                                                                              'type?':
                                                                                                                                                type(
                                                                                                                                                  EventTypeSchemaSchema,
                                                                                                                                                ).and(
                                                                                                                                                  "'muted_topics'",
                                                                                                                                                ),
                                                                                                                                              'muted_topics?':
                                                                                                                                                type(
                                                                                                                                                  type(
                                                                                                                                                    'string | number.integer',
                                                                                                                                                  ).array(),
                                                                                                                                                )
                                                                                                                                                  .array()
                                                                                                                                                  .describe(
                                                                                                                                                    'Array of tuples, where each tuple describes a muted topic.\nThe first element of the tuple is the channel name in which the topic\nhas to be muted, the second element is the topic name to be muted\nand the third element is an integer UNIX timestamp representing\nwhen the topic was muted.\n\n**Changes**: Deprecated in Zulip 6.0 (feature level\n134). Starting with this version, clients that explicitly\nrequested the replacement `user_topic` event type when\nregistering their event queue will not receive this legacy\nevent type.\n\nBefore Zulip 3.0 (feature level 1), the `muted_topics`\narray objects were 2-item tuples and did not include the timestamp\ninformation for when the topic was muted.\n',
                                                                                                                                                  ),
                                                                                                                                              '+': 'reject',
                                                                                                                                            },
                                                                                                                                          ).describe(
                                                                                                                                            "Event sent to a user's clients when that user's set of\nconfigured muted topics have changed.\n",
                                                                                                                                          ),
                                                                                                                                        ),
                                                                                                                                      ).or(
                                                                                                                                        type(
                                                                                                                                          {
                                                                                                                                            'id?':
                                                                                                                                              EventIdSchemaSchema,
                                                                                                                                            'type?':
                                                                                                                                              type(
                                                                                                                                                EventTypeSchemaSchema,
                                                                                                                                              ).and(
                                                                                                                                                "'user_topic'",
                                                                                                                                              ),
                                                                                                                                            'stream_id?':
                                                                                                                                              type(
                                                                                                                                                'number.integer',
                                                                                                                                              ).describe(
                                                                                                                                                'The ID of the channel to which the topic belongs.\n',
                                                                                                                                              ),
                                                                                                                                            'topic_name?':
                                                                                                                                              type(
                                                                                                                                                'string',
                                                                                                                                              ).describe(
                                                                                                                                                "The name of the topic.\n\nFor clients that don't support the `empty_topic_name` [client capability][client-capabilities],\nif the actual topic name is empty string, this field's value will instead\nbe the value of `realm_empty_topic_display_name` found in the\n[`POST /register`](/api/register-queue) response.\n\n**Changes**: Before 10.0 (feature level 334), `empty_topic_name`\nclient capability didn't exist and empty string as the topic name for\nchannel messages wasn't allowed.\n\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n",
                                                                                                                                              ),
                                                                                                                                            'last_updated?':
                                                                                                                                              type(
                                                                                                                                                'number.integer',
                                                                                                                                              ).describe(
                                                                                                                                                'An integer UNIX timestamp representing when the user-topic\nrelationship was last changed.\n',
                                                                                                                                              ),
                                                                                                                                            'visibility_policy?':
                                                                                                                                              type(
                                                                                                                                                'number.integer',
                                                                                                                                              ).describe(
                                                                                                                                                "An integer indicating the user's visibility\npreferences for the topic, such as whether the topic\nis muted.\n\n- 0 = None. Used to indicate that the user no\n  longer has a special visibility policy for this topic.\n- 1 = Muted. Used to record [muted topics](/help/mute-a-topic).\n- 2 = Unmuted. Used to record unmuted topics.\n- 3 = Followed. Used to record [followed topics](/help/follow-a-topic).\n\n**Changes**: In Zulip 7.0 (feature level 219), added followed as\na visibility policy option.\n\nIn Zulip 7.0 (feature level 170), added unmuted as a visibility\npolicy option.\n",
                                                                                                                                              ),
                                                                                                                                            '+': 'reject',
                                                                                                                                          },
                                                                                                                                        ).describe(
                                                                                                                                          "Event sent to a user's clients when the user mutes/unmutes\na topic, or otherwise modifies their personal per-topic\nconfiguration.\n\n**Changes**: New in Zulip 6.0 (feature level 134). Previously,\nclients were notified about changes in muted topic\nconfiguration via the `muted_topics` event type.\n",
                                                                                                                                        ),
                                                                                                                                      ),
                                                                                                                                    ).or(
                                                                                                                                      type(
                                                                                                                                        {
                                                                                                                                          'id?':
                                                                                                                                            EventIdSchemaSchema,
                                                                                                                                          'type?':
                                                                                                                                            type(
                                                                                                                                              EventTypeSchemaSchema,
                                                                                                                                            ).and(
                                                                                                                                              "'muted_users'",
                                                                                                                                            ),
                                                                                                                                          'muted_users?':
                                                                                                                                            type(
                                                                                                                                              type(
                                                                                                                                                {
                                                                                                                                                  'id?':
                                                                                                                                                    type(
                                                                                                                                                      'number.integer',
                                                                                                                                                    ).describe(
                                                                                                                                                      'The ID of the muted user.\n',
                                                                                                                                                    ),
                                                                                                                                                  'timestamp?':
                                                                                                                                                    type(
                                                                                                                                                      'number.integer',
                                                                                                                                                    ).describe(
                                                                                                                                                      'An integer UNIX timestamp representing when the user was muted.\n',
                                                                                                                                                    ),
                                                                                                                                                  '+': 'reject',
                                                                                                                                                },
                                                                                                                                              ).describe(
                                                                                                                                                'Object containing the user ID and timestamp of a muted user.\n',
                                                                                                                                              ),
                                                                                                                                            )
                                                                                                                                              .array()
                                                                                                                                              .describe(
                                                                                                                                                'A list of dictionaries where each dictionary describes\na muted user.\n',
                                                                                                                                              ),
                                                                                                                                          '+': 'reject',
                                                                                                                                        },
                                                                                                                                      ).describe(
                                                                                                                                        "Event sent to a user's clients when that user's set of\nconfigured [muted users](/api/mute-user) have changed.\n\n**Changes**: New in Zulip 4.0 (feature level 48).\n",
                                                                                                                                      ),
                                                                                                                                    ),
                                                                                                                                  ).or(
                                                                                                                                    type(
                                                                                                                                      {
                                                                                                                                        'id?':
                                                                                                                                          EventIdSchemaSchema,
                                                                                                                                        'type?':
                                                                                                                                          type(
                                                                                                                                            EventTypeSchemaSchema,
                                                                                                                                          ).and(
                                                                                                                                            "'heartbeat'",
                                                                                                                                          ),
                                                                                                                                        '+': 'reject',
                                                                                                                                      },
                                                                                                                                    ).describe(
                                                                                                                                      'Heartbeat events are sent by the server to avoid\nlongpolling connections being affected by networks that\nkill idle HTTP connections.\n\nClients do not need to do anything to process these\nevents, beyond the common `last_event_id` accounting.\n',
                                                                                                                                    ),
                                                                                                                                  ),
                                                                                                                                ).or(
                                                                                                                                  type(
                                                                                                                                    {
                                                                                                                                      'id?':
                                                                                                                                        EventIdSchemaSchema,
                                                                                                                                      'type?':
                                                                                                                                        type(
                                                                                                                                          EventTypeSchemaSchema,
                                                                                                                                        ).and(
                                                                                                                                          "'onboarding_steps'",
                                                                                                                                        ),
                                                                                                                                      'onboarding_steps?':
                                                                                                                                        type(
                                                                                                                                          OnboardingStepSchema,
                                                                                                                                        )
                                                                                                                                          .array()
                                                                                                                                          .describe(
                                                                                                                                            'An array of dictionaries where each dictionary contains details about a\nsingle onboarding step.\n\n**Changes**: Before Zulip 8.0 (feature level 233), this array was named\n`hotspots`. Prior to this feature level, one-time notice onboarding\nsteps were not supported, and the `type` field in these objects did not\nexist as all onboarding steps were implicitly hotspots.\n',
                                                                                                                                          ),
                                                                                                                                      '+': 'reject',
                                                                                                                                    },
                                                                                                                                  ).describe(
                                                                                                                                    'Event sent when the set of onboarding steps to show for the current user\nhas changed (e.g. because the user dismissed one).\n\nClients that feature a similar tutorial experience to the Zulip web app\nmay want to handle these events.\n\n**Changes**: Before Zulip 8.0 (feature level 233), this event was named\n`hotspots`. Prior to this feature level, one-time notice onboarding\nsteps were not supported.\n',
                                                                                                                                  ),
                                                                                                                                ),
                                                                                                                              ).or(
                                                                                                                                type(
                                                                                                                                  {
                                                                                                                                    id: EventIdSchemaSchema,
                                                                                                                                    type: type(
                                                                                                                                      EventTypeSchemaSchema,
                                                                                                                                    ).and(
                                                                                                                                      "'update_message'",
                                                                                                                                    ),
                                                                                                                                    user_id:
                                                                                                                                      type(
                                                                                                                                        'number.integer | null',
                                                                                                                                      ).describe(
                                                                                                                                        'The ID of the user who sent the message.\n\nWill be `null` when event is for a rendering update of the original\nmessage, such as for an [inline URL preview][inline-url-previews].\n\n**Changes**: Prior to Zulip 5.0 (feature level 114), this field was\nomitted for [inline URL preview][inline-url-previews] updates.\n',
                                                                                                                                      ),
                                                                                                                                    rendering_only:
                                                                                                                                      type(
                                                                                                                                        'boolean',
                                                                                                                                      ).describe(
                                                                                                                                        'Whether the event only updates the rendered content of the message.\n\nThis field should be used by clients to determine if the event\nonly provides a rendering update to the message content,\nsuch as for an [inline URL preview][inline-url-previews].\nWhen `true`, the event does not reflect a user-generated edit\nand does not modify the message history.\n\n**Changes**: New in Zulip 5.0 (feature level 114). Clients can\ncorrectly identify these rendering update events prior to this\nfeature level by checking whether the `user_id` field was omitted.\n',
                                                                                                                                      ),
                                                                                                                                    message_id:
                                                                                                                                      type(
                                                                                                                                        'number.integer',
                                                                                                                                      ).describe(
                                                                                                                                        "The ID of the message which was edited or updated.\n\nThis field should be used to apply content edits to the client's\ncached message history, or to apply rendered content updates.\n\nIf the channel or topic was changed, the set of moved messages is\nencoded in the separate `message_ids` field, which is guaranteed\nto include `message_id`.\n",
                                                                                                                                      ),
                                                                                                                                    message_ids:
                                                                                                                                      type(
                                                                                                                                        'number.integer[]',
                                                                                                                                      ).describe(
                                                                                                                                        'A sorted list of IDs of messages to which any channel or topic\nchanges encoded in this event should be applied.\n\nThis list always includes `message_id`, even when there are no\nchannel or topic changes to apply.\n\nThese messages are guaranteed to have all been previously sent\nto channel `stream_id` with topic `orig_subject`, and have been\nmoved to `new_stream_id` with topic `subject` (if those fields\nare present in the event).\n\nClients processing these events should update all cached message\nhistory associated with the moved messages (including adjusting\n`unread_msgs` data structures, where the client may not have the\nmessage itself in its history) to reflect the new channel and\ntopic.\n\nContent changes should be applied only to the single message\nindicated by `message_id`.\n\n**Changes**: Before Zulip 11.0 (feature level 393), this list\nwas not guaranteed to be sorted.\n',
                                                                                                                                      ),
                                                                                                                                    flags:
                                                                                                                                      type(
                                                                                                                                        'string[]',
                                                                                                                                      ).describe(
                                                                                                                                        "The user's personal [message flags][message-flags] for the\nmessage with ID `message_id` following the edit.\n\nA client application should compare these to the original flags\nto identify cases where a mention or alert word was added by the\nedit.\n\n**Changes**: In Zulip 8.0 (feature level 224), the `wildcard_mentioned`\nflag was deprecated in favor of the `stream_wildcard_mentioned` and\n`topic_wildcard_mentioned` flags. The `wildcard_mentioned` flag exists\nfor backwards compatibility with older clients and equals\n`stream_wildcard_mentioned || topic_wildcard_mentioned`. Clients\nsupporting older server versions should treat this field as a previous\nname for the `stream_wildcard_mentioned` flag as topic wildcard mentions\nwere not available prior to this feature level.\n\n[message-flags]: /api/update-message-flags#available-flags\n",
                                                                                                                                      ),
                                                                                                                                    edit_timestamp:
                                                                                                                                      type(
                                                                                                                                        'number.integer',
                                                                                                                                      ).describe(
                                                                                                                                        'The UNIX timestamp when this message edit operation was processed by\nthe server, in UTC seconds.\n\n**Changes**: Prior to Zulip 5.0 (feature level 114), this field\nwas omitted for [inline URL preview][inline-url-previews] updates.\n',
                                                                                                                                      ),
                                                                                                                                    'stream_name?':
                                                                                                                                      type(
                                                                                                                                        'string',
                                                                                                                                      ).describe(
                                                                                                                                        'Only present if the message was edited and originally sent to a channel.\n\nThe name of the channel that the message was sent to. Clients\nare recommended to use the `stream_id` field instead.\n',
                                                                                                                                      ),
                                                                                                                                    'stream_id?':
                                                                                                                                      type(
                                                                                                                                        'number.integer',
                                                                                                                                      ).describe(
                                                                                                                                        'Only present if the message was edited and originally sent to a channel.\n\nThe pre-edit channel for all of the messages with IDs in\n`message_ids`.\n\n**Changes**: As of Zulip 5.0 (feature level 112), this field\nis present for all edits to a channel message. Previously, it\nwas not present when only the content of the channel message was\nedited.\n',
                                                                                                                                      ),
                                                                                                                                    'new_stream_id?':
                                                                                                                                      type(
                                                                                                                                        'number.integer',
                                                                                                                                      ).describe(
                                                                                                                                        'Only present if message(s) were moved to a different channel.\n\nThe post-edit channel for all of the messages with IDs in\n`message_ids`.\n',
                                                                                                                                      ),
                                                                                                                                    'propagate_mode?':
                                                                                                                                      type(
                                                                                                                                        "'change_one' | 'change_later' | 'change_all'",
                                                                                                                                      ).describe(
                                                                                                                                        'Only present if this event moved messages to a different\ntopic and/or channel.\n\nThe choice the editing user made about which messages should be\naffected by a channel/topic edit:\n\n- `"change_one"`: Just change the one indicated in `message_id`.\n- `"change_later"`: Change messages in the same topic that had\n  been sent after this one.\n- `"change_all"`: Change all messages in that topic.\n\nThis parameter should be used to decide whether to change\nnavigation and compose box state in response to the edit. For\nexample, if the user was previously in topic narrow, and the\ntopic was edited with `"change_later"` or `"change_all"`, the Zulip\nweb app will automatically navigate to the new topic narrow.\nSimilarly, a message being composed to the old topic should\nhave its recipient changed to the new topic.\n\nThis navigation makes it much more convenient to move content\nbetween topics without disruption or messages continuing\nto be sent to the pre-edit topic by accident.\n',
                                                                                                                                      ),
                                                                                                                                    'orig_subject?':
                                                                                                                                      type(
                                                                                                                                        'string',
                                                                                                                                      ).describe(
                                                                                                                                        "Only present if this event moved messages to a different\ntopic and/or channel.\n\nThe pre-edit topic for all of the messages with IDs in\n`message_ids`.\n\nFor clients that don't support the `empty_topic_name` [client capability][client-capabilities],\nif the actual pre-edit topic name is empty string, this field's value will instead\nbe the value of `realm_empty_topic_display_name` found in the\n[`POST /register`](/api/register-queue) response.\n\n**Changes**: Before 10.0 (feature level 334), `empty_topic_name`\nclient capability didn't exist and empty string as the topic name for\nchannel messages wasn't allowed.\n\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n",
                                                                                                                                      ),
                                                                                                                                    'subject?':
                                                                                                                                      type(
                                                                                                                                        'string',
                                                                                                                                      ).describe(
                                                                                                                                        "Only present if this event moved messages to a different topic;\nthis field will not be present when moving messages to the same\ntopic name in a different channel.\n\nThe post-edit topic for all of the messages with IDs in\n`message_ids`.\n\nFor clients that don't support the `empty_topic_name` [client capability][client-capabilities],\nif the actual post-edit topic name is empty string, this field's value will instead\nbe the value of `realm_empty_topic_display_name` found in the\n[`POST /register`](/api/register-queue) response.\n\n**Changes**: Before 10.0 (feature level 334), `empty_topic_name`\nclient capability didn't exist and empty string as the topic name for\nchannel messages wasn't allowed.\n\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n",
                                                                                                                                      ),
                                                                                                                                    'topic_links?':
                                                                                                                                      type(
                                                                                                                                        type(
                                                                                                                                          {
                                                                                                                                            'text?':
                                                                                                                                              type(
                                                                                                                                                'string',
                                                                                                                                              ).describe(
                                                                                                                                                'The original link text present in the topic.\n',
                                                                                                                                              ),
                                                                                                                                            'url?':
                                                                                                                                              type(
                                                                                                                                                'string',
                                                                                                                                              ).describe(
                                                                                                                                                'The expanded target url which the link points to.\n',
                                                                                                                                              ),
                                                                                                                                            '+': 'reject',
                                                                                                                                          },
                                                                                                                                        ),
                                                                                                                                      )
                                                                                                                                        .array()
                                                                                                                                        .describe(
                                                                                                                                          "Only present if this event moved messages to a different topic;\nthis field will not be present when moving messages to the same\ntopic name in a different channel.\n\nData on any links to be included in the `topic`\nline (these are generated by\n[custom linkification filter](/help/add-a-custom-linkifier)\nthat match content in the message's topic.), corresponding\nto the post-edit topic.\n\n**Changes**: This field contained a list of urls before\nZulip 4.0 (feature level 46).\n\nNew in Zulip 3.0 (feature level 1). Previously, this field\nwas called `subject_links`; clients are recommended to\nrename `subject_links` to `topic_links` if present for\ncompatibility with older Zulip servers.\n",
                                                                                                                                        ),
                                                                                                                                    'orig_content?':
                                                                                                                                      type(
                                                                                                                                        'string',
                                                                                                                                      ).describe(
                                                                                                                                        'Only present if this event changed the message content.\n\nThe original content of the message with ID `message_id`\nimmediately prior to this edit, in the original [Zulip-flavored Markdown](/help/format-your-message-using-markdown) format.\n',
                                                                                                                                      ),
                                                                                                                                    'orig_rendered_content?':
                                                                                                                                      type(
                                                                                                                                        'string',
                                                                                                                                      ).describe(
                                                                                                                                        "Only present if this event changed the message content.\n\nThe original content of the message with ID `message_id`\nimmediately prior to this edit, rendered as HTML.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n",
                                                                                                                                      ),
                                                                                                                                    'content?':
                                                                                                                                      type(
                                                                                                                                        'string',
                                                                                                                                      ).describe(
                                                                                                                                        'Only present if this event changed the message content or\nupdated the message content for an\n[inline URL preview][inline-url-previews].\n\nThe new content of the message with ID `message_id`, in the\noriginal [Zulip-flavored Markdown](/help/format-your-message-using-markdown) format.\n',
                                                                                                                                      ),
                                                                                                                                    'rendered_content?':
                                                                                                                                      type(
                                                                                                                                        'string',
                                                                                                                                      ).describe(
                                                                                                                                        "Only present if this event changed the message content or\nupdated the message content for an\n[inline URL preview][inline-url-previews].\n\nThe new content of the message with ID `message_id`,\nrendered in HTML.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n",
                                                                                                                                      ),
                                                                                                                                    'is_me_message?':
                                                                                                                                      type(
                                                                                                                                        'boolean',
                                                                                                                                      ).describe(
                                                                                                                                        'Only present if this event changed the message content.\n\nWhether the message with ID `message_id` is now a\n[/me status message][status-messages].\n\n[status-messages]: /help/format-your-message-using-markdown#status-messages\n',
                                                                                                                                      ),
                                                                                                                                    '+': 'reject',
                                                                                                                                  },
                                                                                                                                ).describe(
                                                                                                                                  "Event sent when a message's content, topic and/or\nchannel has been edited or when a message's content\nhas a rendering update, such as for an\n[inline URL preview][inline-url-previews].\nSent to all users who had received the original\nmessage.\n\n[inline-url-previews]: https://zulip.readthedocs.io/en/latest/subsystems/sending-messages.html#inline-url-previews\n\n**Changes**: In Zulip 10.0 (feature level 284), removed the\n`prev_rendered_content_version` field as it is an internal\nserver implementation detail not used by any client.\n",
                                                                                                                                ),
                                                                                                                              ),
                                                                                                                            ).or(
                                                                                                                              type(
                                                                                                                                {
                                                                                                                                  'id?':
                                                                                                                                    EventIdSchemaSchema,
                                                                                                                                  'type?':
                                                                                                                                    type(
                                                                                                                                      EventTypeSchemaSchema,
                                                                                                                                    ).and(
                                                                                                                                      "'typing'",
                                                                                                                                    ),
                                                                                                                                  'op?':
                                                                                                                                    "'start'",
                                                                                                                                  'message_type?':
                                                                                                                                    type(
                                                                                                                                      "'direct' | 'stream'",
                                                                                                                                    ).describe(
                                                                                                                                      'Type of message being composed. Must be `"stream"` or `"direct"`.\n\n**Changes**: In Zulip 8.0 (feature level 215), replaced the\nvalue `"private"` with `"direct"`.\n\nNew in Zulip 4.0 (feature level 58). Previously, all typing\nnotifications were implicitly direct messages.\n',
                                                                                                                                    ),
                                                                                                                                  'sender?':
                                                                                                                                    type(
                                                                                                                                      {
                                                                                                                                        'user_id?':
                                                                                                                                          type(
                                                                                                                                            'number.integer',
                                                                                                                                          ).describe(
                                                                                                                                            "The user's ID.\n",
                                                                                                                                          ),
                                                                                                                                        'email?':
                                                                                                                                          type(
                                                                                                                                            'string',
                                                                                                                                          ).describe(
                                                                                                                                            'The Zulip API email address for the user.\n',
                                                                                                                                          ),
                                                                                                                                        '+': 'reject',
                                                                                                                                      },
                                                                                                                                    ).describe(
                                                                                                                                      'Object describing the user who is typing the message.\n',
                                                                                                                                    ),
                                                                                                                                  'recipients?':
                                                                                                                                    type(
                                                                                                                                      type(
                                                                                                                                        {
                                                                                                                                          'user_id?':
                                                                                                                                            type(
                                                                                                                                              'number.integer',
                                                                                                                                            ).describe(
                                                                                                                                              'The ID of the user.\n',
                                                                                                                                            ),
                                                                                                                                          'email?':
                                                                                                                                            type(
                                                                                                                                              'string',
                                                                                                                                            ).describe(
                                                                                                                                              'The Zulip API email address for the user.\n',
                                                                                                                                            ),
                                                                                                                                          '+': 'reject',
                                                                                                                                        },
                                                                                                                                      ).describe(
                                                                                                                                        'Object containing the user ID and Zulip API email of a recipient.\n',
                                                                                                                                      ),
                                                                                                                                    )
                                                                                                                                      .array()
                                                                                                                                      .describe(
                                                                                                                                        'Only present if `message_type` is `"direct"`.\n\nArray of dictionaries describing the set of users who would be\nrecipients of the message being typed. Each dictionary contains\ndetails about one of the recipients. The sending user is guaranteed\nto appear among the recipients.\n',
                                                                                                                                      ),
                                                                                                                                  'stream_id?':
                                                                                                                                    type(
                                                                                                                                      'number.integer',
                                                                                                                                    ).describe(
                                                                                                                                      'Only present if `message_type` is `"stream"`.\n\nThe unique ID of the channel to which message is being typed.\n\n**Changes**: New in Zulip 4.0 (feature level 58). Previously,\ntyping notifications were only for direct messages.\n',
                                                                                                                                    ),
                                                                                                                                  'topic?':
                                                                                                                                    type(
                                                                                                                                      'string',
                                                                                                                                    ).describe(
                                                                                                                                      "Only present if `message_type` is `\"stream\"`.\n\nTopic within the channel where the message is being typed.\n\nFor clients that don't support the `empty_topic_name` [client capability][client-capabilities],\nif the actual topic name is empty string, this field's value will instead\nbe the value of `realm_empty_topic_display_name` found in the\n[`POST /register`](/api/register-queue) response.\n\n**Changes**: Before 10.0 (feature level 334), `empty_topic_name`\nclient capability didn't exist and empty string as the topic name for\nchannel messages wasn't allowed.\n\nNew in Zulip 4.0 (feature level 58). Previously, typing notifications\nwere only for direct messages.\n\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n",
                                                                                                                                    ),
                                                                                                                                  '+': 'reject',
                                                                                                                                },
                                                                                                                              ).describe(
                                                                                                                                'Event sent when a user starts typing a message.\n\nSent to all clients for users who would receive the\nmessage being typed, with the additional rule that typing\nnotifications for channel messages are only sent to clients\nthat included `stream_typing_notifications` in their\n[client capabilities][client-capabilities] when registering\nthe event queue.\n\nSee [POST /typing](/api/set-typing-status) endpoint for more details.\n\n**Changes**: Typing notifications for channel messages are new in\nZulip 4.0 (feature level 58).\n\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n',
                                                                                                                              ),
                                                                                                                            ),
                                                                                                                          ).or(
                                                                                                                            type(
                                                                                                                              {
                                                                                                                                'id?':
                                                                                                                                  EventIdSchemaSchema,
                                                                                                                                'type?':
                                                                                                                                  type(
                                                                                                                                    EventTypeSchemaSchema,
                                                                                                                                  ).and(
                                                                                                                                    "'typing'",
                                                                                                                                  ),
                                                                                                                                'op?':
                                                                                                                                  "'stop'",
                                                                                                                                'message_type?':
                                                                                                                                  type(
                                                                                                                                    "'direct' | 'stream'",
                                                                                                                                  ).describe(
                                                                                                                                    'Type of message being composed. Must be `"stream"` or `"direct"`.\n\n**Changes**: In Zulip 8.0 (feature level 215), replaced the\nvalue `"private"` with `"direct"`.\n\nNew in Zulip 4.0 (feature level 58). Previously all typing\nnotifications were implicitly direct messages.\n',
                                                                                                                                  ),
                                                                                                                                'sender?':
                                                                                                                                  type(
                                                                                                                                    {
                                                                                                                                      'user_id?':
                                                                                                                                        type(
                                                                                                                                          'number.integer',
                                                                                                                                        ).describe(
                                                                                                                                          "The user's ID.\n",
                                                                                                                                        ),
                                                                                                                                      'email?':
                                                                                                                                        type(
                                                                                                                                          'string',
                                                                                                                                        ).describe(
                                                                                                                                          'The Zulip API email address for the user.\n',
                                                                                                                                        ),
                                                                                                                                      '+': 'reject',
                                                                                                                                    },
                                                                                                                                  ).describe(
                                                                                                                                    'Object describing the user who was previously typing the message.\n',
                                                                                                                                  ),
                                                                                                                                'recipients?':
                                                                                                                                  type(
                                                                                                                                    type(
                                                                                                                                      {
                                                                                                                                        'user_id?':
                                                                                                                                          type(
                                                                                                                                            'number.integer',
                                                                                                                                          ).describe(
                                                                                                                                            'The ID of the user.\n',
                                                                                                                                          ),
                                                                                                                                        'email?':
                                                                                                                                          type(
                                                                                                                                            'string',
                                                                                                                                          ).describe(
                                                                                                                                            'The Zulip API email address for the user.\n',
                                                                                                                                          ),
                                                                                                                                        '+': 'reject',
                                                                                                                                      },
                                                                                                                                    ).describe(
                                                                                                                                      'Object containing the user ID and email of a recipient.\n',
                                                                                                                                    ),
                                                                                                                                  )
                                                                                                                                    .array()
                                                                                                                                    .describe(
                                                                                                                                      'Only present if `message_type` is `"direct"`.\n\nArray of dictionaries describing the set of users who would be\nrecipients of the message that was previously being typed. Each\ndictionary contains details about one of the recipients. The\nsending user is guaranteed to appear among the recipients.\n',
                                                                                                                                    ),
                                                                                                                                'stream_id?':
                                                                                                                                  type(
                                                                                                                                    'number.integer',
                                                                                                                                  ).describe(
                                                                                                                                    'Only present if `message_type` is `"stream"`.\n\nThe unique ID of the channel to which message is being typed.\n\n**Changes**: New in Zulip 4.0 (feature level 58). Previously,\ntyping notifications were only for direct messages.\n',
                                                                                                                                  ),
                                                                                                                                'topic?':
                                                                                                                                  type(
                                                                                                                                    'string',
                                                                                                                                  ).describe(
                                                                                                                                    'Only present if `message_type` is `"stream"`.\n\nTopic within the channel where the message is being typed.\n\n**Changes**: New in Zulip 4.0 (feature level 58). Previously,\ntyping notifications were only for direct messages.\n',
                                                                                                                                  ),
                                                                                                                                '+': 'reject',
                                                                                                                              },
                                                                                                                            ).describe(
                                                                                                                              'Event sent when a user stops typing a message.\n\nSent to all clients for users who would receive the message\nthat was previously being typed, with the additional rule\nthat typing notifications for channel messages are only sent to\nclients that included `stream_typing_notifications` in their\n[client capabilities][client-capabilities] when registering\nthe event queue.\n\nSee [POST /typing](/api/set-typing-status) endpoint for more details.\n\n**Changes**: Typing notifications for channel messages are new in\nZulip 4.0 (feature level 58).\n\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n',
                                                                                                                            ),
                                                                                                                          ),
                                                                                                                        ).or(
                                                                                                                          type(
                                                                                                                            {
                                                                                                                              'id?':
                                                                                                                                EventIdSchemaSchema,
                                                                                                                              'type?':
                                                                                                                                type(
                                                                                                                                  EventTypeSchemaSchema,
                                                                                                                                ).and(
                                                                                                                                  "'typing_edit_message'",
                                                                                                                                ),
                                                                                                                              'op?':
                                                                                                                                "'start'",
                                                                                                                              'sender_id?':
                                                                                                                                type(
                                                                                                                                  'number.integer',
                                                                                                                                ).describe(
                                                                                                                                  'The ID of the user who is typing the edit of the\nmessage.\n\nClients should be careful to display this user as the person who\nis typing, not that of the sender of the message, in case a\ncollaborative editing feature be might be added in the future.\n',
                                                                                                                                ),
                                                                                                                              'message_id?':
                                                                                                                                type(
                                                                                                                                  'number.integer',
                                                                                                                                ).describe(
                                                                                                                                  'Indicates the message id of the message that is being edited.\n',
                                                                                                                                ),
                                                                                                                              'recipient?':
                                                                                                                                type(
                                                                                                                                  {
                                                                                                                                    'type?':
                                                                                                                                      type(
                                                                                                                                        "'direct' | 'channel'",
                                                                                                                                      ).describe(
                                                                                                                                        'Type of message being composed. Must be `"channel"` or `"direct"`.\n',
                                                                                                                                      ),
                                                                                                                                    'channel_id?':
                                                                                                                                      type(
                                                                                                                                        'number.integer',
                                                                                                                                      ).describe(
                                                                                                                                        'Only present if `type` is `"channel"`.\n\nThe unique ID of the channel to which message is being edited.\n',
                                                                                                                                      ),
                                                                                                                                    'topic?':
                                                                                                                                      type(
                                                                                                                                        'string',
                                                                                                                                      ).describe(
                                                                                                                                        'Only present if `type` is `"channel"`.\n\nTopic within the channel where the message is being edited.\n',
                                                                                                                                      ),
                                                                                                                                    'user_ids?':
                                                                                                                                      type(
                                                                                                                                        'number.integer[]',
                                                                                                                                      ).describe(
                                                                                                                                        'Present only if `type` is `direct`.\n\nThe user IDs of every recipient of this direct message.\n',
                                                                                                                                      ),
                                                                                                                                    '+': 'reject',
                                                                                                                                  },
                                                                                                                                ).describe(
                                                                                                                                  'Object containing details about recipients of message edit typing notification.\n',
                                                                                                                                ),
                                                                                                                              '+': 'reject',
                                                                                                                            },
                                                                                                                          ).describe(
                                                                                                                            "Event sent when a user starts editing a message.\nEvent sent when a user starts typing in a textarea to edit the\ncontent of a message. See the [edit message typing notifications\nendpoint](/api/set-typing-status-for-message-edit).\n\nClients requesting `typing_edit_message` event type that have\n`receives_typing_notifications` enabled will receive this event if\nthey would have been notified if the message's content edit were to\nbe saved (E.g., because they were a direct message recipient or\nare a subscribe to the channel).\n\n**Changes**: New in Zulip 10.0 (feature level 351). Previously,\ntyping notifications were not available when editing messages.\n",
                                                                                                                          ),
                                                                                                                        ),
                                                                                                                      ).or(
                                                                                                                        type(
                                                                                                                          {
                                                                                                                            'id?':
                                                                                                                              EventIdSchemaSchema,
                                                                                                                            'type?':
                                                                                                                              type(
                                                                                                                                EventTypeSchemaSchema,
                                                                                                                              ).and(
                                                                                                                                "'typing_edit_message'",
                                                                                                                              ),
                                                                                                                            'op?':
                                                                                                                              "'stop'",
                                                                                                                            'sender_id?':
                                                                                                                              type(
                                                                                                                                'number.integer',
                                                                                                                              ).describe(
                                                                                                                                'The ID of the user who sent the message.\n',
                                                                                                                              ),
                                                                                                                            'message_id?':
                                                                                                                              type(
                                                                                                                                'number.integer',
                                                                                                                              ).describe(
                                                                                                                                'Indicates the message id of the message that is being edited.\n',
                                                                                                                              ),
                                                                                                                            'recipient?':
                                                                                                                              type(
                                                                                                                                {
                                                                                                                                  'type?':
                                                                                                                                    type(
                                                                                                                                      "'direct' | 'channel'",
                                                                                                                                    ).describe(
                                                                                                                                      'Type of message being composed. Must be `"channel"` or `"direct"`.\n',
                                                                                                                                    ),
                                                                                                                                  'channel_id?':
                                                                                                                                    type(
                                                                                                                                      'number.integer',
                                                                                                                                    ).describe(
                                                                                                                                      'Only present if `type` is `"channel"`.\n\nThe unique ID of the channel to which message is being edited.\n',
                                                                                                                                    ),
                                                                                                                                  'topic?':
                                                                                                                                    type(
                                                                                                                                      'string',
                                                                                                                                    ).describe(
                                                                                                                                      'Only present if `type` is `"channel"`.\n\nTopic within the channel where the message is being edited.\n',
                                                                                                                                    ),
                                                                                                                                  'user_ids?':
                                                                                                                                    type(
                                                                                                                                      'number.integer[]',
                                                                                                                                    ).describe(
                                                                                                                                      'Present only if `type` is `direct`.\n\nThe user IDs of every recipient of this direct message.\n',
                                                                                                                                    ),
                                                                                                                                  '+': 'reject',
                                                                                                                                },
                                                                                                                              ).describe(
                                                                                                                                'Object containing details about recipients of message edit typing notification.\n',
                                                                                                                              ),
                                                                                                                            '+': 'reject',
                                                                                                                          },
                                                                                                                        ).describe(
                                                                                                                          "Event sent when a user stops typing in a textarea to edit the\ncontent of a message. See the [edit message typing notifications\nendpoint](/api/set-typing-status-for-message-edit).\n\nClients requesting `typing_edit_message` event type that have\n`receives_typing_notifications` enabled will receive this event if\nthey would have been notified if the message's content edit were to\nbe saved (E.g., because they were a direct message recipient or\nare a subscribe to the channel).\n\n**Changes**: New in Zulip 10.0 (feature level 351). Previously,\ntyping notifications were not available when editing messages.\n",
                                                                                                                        ),
                                                                                                                      ),
                                                                                                                    ).or(
                                                                                                                      type(
                                                                                                                        {
                                                                                                                          'id?':
                                                                                                                            EventIdSchemaSchema,
                                                                                                                          'type?':
                                                                                                                            type(
                                                                                                                              EventTypeSchemaSchema,
                                                                                                                            ).and(
                                                                                                                              "'url_embed_data'",
                                                                                                                            ),
                                                                                                                          'content?':
                                                                                                                            type(
                                                                                                                              'string',
                                                                                                                            ).describe(
                                                                                                                              'The raw Markdown content that was re-rendered.\n',
                                                                                                                            ),
                                                                                                                          'rendered_content?':
                                                                                                                            type(
                                                                                                                              'string',
                                                                                                                            ).describe(
                                                                                                                              'That content re-rendered as HTML, with the fetched URL\nembed data included.\n',
                                                                                                                            ),
                                                                                                                          '+': 'reject',
                                                                                                                        },
                                                                                                                      ).describe(
                                                                                                                        "Event sent to a user when the server finishes fetching the\n[URL embed data](/help/image-video-and-website-previews) for\ncontent they asked it to render via\n[`POST /messages/render`](/api/render-message) with\n`populate_url_embed_data`, if that changes the rendered\ncontent.\n\nBecause fetching that data can be slow, the render response\nomits what the server did not already have; this event then\ndelivers the content re-rendered with the fetched data, so the\nclient can live-update what it is displaying. The event is sent\nto all of the user's clients.\n\nClients should apply `rendered_content` only if `content` still\nmatches what they are displaying, since the user may have\nedited it while the data was being fetched.\n\nThe server tracks only the user's most recent render with\n`populate_url_embed_data`, across all of their clients.\nRequesting another, from any client, drops an earlier one\nthat is still queued or still being fetched, as does leaving\nit queued for several minutes. Clients should therefore not\nexpect this event for every render they request.\n\n**Changes**: New in Zulip 13.0 (feature level 513).\n",
                                                                                                                      ),
                                                                                                                    ),
                                                                                                                  ).or(
                                                                                                                    type(
                                                                                                                      {
                                                                                                                        'id?':
                                                                                                                          EventIdSchemaSchema,
                                                                                                                        'type?':
                                                                                                                          type(
                                                                                                                            EventTypeSchemaSchema,
                                                                                                                          ).and(
                                                                                                                            "'update_message_flags'",
                                                                                                                          ),
                                                                                                                        'op?':
                                                                                                                          "'add'",
                                                                                                                        'operation?':
                                                                                                                          type(
                                                                                                                            "'add'",
                                                                                                                          ).describe(
                                                                                                                            'Old name for the `op` field in this event type.\n\n**Deprecated** in Zulip 4.0 (feature level 32), and\nreplaced by the `op` field.\n',
                                                                                                                          ),
                                                                                                                        'flag?':
                                                                                                                          type(
                                                                                                                            'string',
                                                                                                                          ).describe(
                                                                                                                            'The [flag][message-flags] that was added.\n',
                                                                                                                          ),
                                                                                                                        'messages?':
                                                                                                                          type(
                                                                                                                            'number.integer[]',
                                                                                                                          ).describe(
                                                                                                                            'Array containing the IDs of all messages to which\nthe flag was added.\n',
                                                                                                                          ),
                                                                                                                        'all?':
                                                                                                                          type(
                                                                                                                            'boolean',
                                                                                                                          ).describe(
                                                                                                                            'Whether the specified flag was added to all messages.\nThis field is only relevant for the `"read"` flag, and\nwill be `false` for all other flags.\n\nWhen `true` for the `"read"` flag, then the `messages`\narray will be empty.\n',
                                                                                                                          ),
                                                                                                                        '+': 'reject',
                                                                                                                      },
                                                                                                                    ).describe(
                                                                                                                      'Event sent to a user when [message flags][message-flags] are added\nto messages.\n\nThis can reflect a direct user action, or can be the indirect\nconsequence of another action. Whatever the cause, if there\'s a change\nin the set of message flags that the user has for a message, then an\n`update_message_flags` event will be sent with the change. Note\nthat this applies when the user already had access to the message, and\ncontinues to have access to it. When a message newly appears or\ndisappears, a [`message`][message-event] or\n[`delete_message`][message-delete] event is sent instead.\n\nSome examples of actions that trigger an `update_message_flags`\nevent:\n\n- The `"starred"` flag is added when the user chooses to [star a\n  message](/help/star-a-message).\n- The `"read"` flag is added when the user marks messages as read by\n  scrolling through them, or uses [Mark all messages as read][all-read]\n  on a conversation.\n- The `"read"` flag is added when the user [mutes](/help/mute-a-user) a\n  message\'s sender.\n- The `"read"` flag is added after the user unsubscribes from a channel,\n  or messages are moved to a not-subscribed channel, provided the user\n  can still access the messages at all. Note a\n  [`delete_message`][message-delete] event is sent in the case where the\n  user can no longer access the messages.\n\nIn some cases, a change in message flags that\'s caused by another change\nmay happen a short while after the original change, rather than\nsimultaneously. For example, when messages that were unread are moved to\na channel where the user is not subscribed, the resulting change in\nmessage flags (and the corresponding `update_message_flags` event with\nflag `"read"`) may happen later than the message move itself. The delay\nin that example is typically at most a few hundred milliseconds and can\nin rare cases be minutes or longer.\n\n[message-flags]: /api/update-message-flags#available-flags\n[message-event]: /api/get-events#message\n[message-delete]: /api/get-events#delete_message\n[all-read]: /help/marking-messages-as-read#mark-messages-in-multiple-topics-and-channels-as-read\n',
                                                                                                                    ),
                                                                                                                  ),
                                                                                                                ).or(
                                                                                                                  type(
                                                                                                                    {
                                                                                                                      'id?':
                                                                                                                        EventIdSchemaSchema,
                                                                                                                      'type?':
                                                                                                                        type(
                                                                                                                          EventTypeSchemaSchema,
                                                                                                                        ).and(
                                                                                                                          "'update_message_flags'",
                                                                                                                        ),
                                                                                                                      'op?':
                                                                                                                        "'remove'",
                                                                                                                      'operation?':
                                                                                                                        type(
                                                                                                                          "'remove'",
                                                                                                                        ).describe(
                                                                                                                          'Old name for the `op` field in this event type.\n\n**Deprecated** in Zulip 4.0 (feature level 32), and\nreplaced by the `op` field.\n',
                                                                                                                        ),
                                                                                                                      'flag?':
                                                                                                                        type(
                                                                                                                          'string',
                                                                                                                        ).describe(
                                                                                                                          'The [flag][message-flags] to be removed.\n',
                                                                                                                        ),
                                                                                                                      'messages?':
                                                                                                                        type(
                                                                                                                          'number.integer[]',
                                                                                                                        ).describe(
                                                                                                                          'Array containing the IDs of the messages from which the flag\nwas removed.\n',
                                                                                                                        ),
                                                                                                                      'all?':
                                                                                                                        type(
                                                                                                                          'boolean',
                                                                                                                        ).describe(
                                                                                                                          'Will be `false` for all specified flags.\n\n**Deprecated** and will be removed in a future release.\n',
                                                                                                                        ),
                                                                                                                      'message_details?':
                                                                                                                        type(
                                                                                                                          {
                                                                                                                            '[string]':
                                                                                                                              type(
                                                                                                                                {
                                                                                                                                  type: type(
                                                                                                                                    "'private' | 'stream'",
                                                                                                                                  ).describe(
                                                                                                                                    'The type of this message. Either `"stream"` or `"private"`.\n',
                                                                                                                                  ),
                                                                                                                                  'mentioned?':
                                                                                                                                    type(
                                                                                                                                      'boolean',
                                                                                                                                    ).describe(
                                                                                                                                      'A flag which indicates whether the message contains a mention\nof the user.\n\nPresent only if the message mentions the current user.\n',
                                                                                                                                    ),
                                                                                                                                  'user_ids?':
                                                                                                                                    type(
                                                                                                                                      'number.integer[]',
                                                                                                                                    ).describe(
                                                                                                                                      'Present only if `type` is `private`.\n\nThe user IDs of every recipient of this direct message, excluding yourself.\nWill be the empty list for a message you had sent to only yourself.\n',
                                                                                                                                    ),
                                                                                                                                  'stream_id?':
                                                                                                                                    type(
                                                                                                                                      'number.integer',
                                                                                                                                    ).describe(
                                                                                                                                      'Present only if `type` is `"stream"`.\n\nThe ID of the channel where the message was sent.\n',
                                                                                                                                    ),
                                                                                                                                  'topic?':
                                                                                                                                    type(
                                                                                                                                      'string',
                                                                                                                                    ).describe(
                                                                                                                                      "Present only if `type` is `\"stream\"`.\n\nName of the topic where the message was sent.\n\nFor clients that don't support the `empty_topic_name` [client capability][client-capabilities],\nif the actual topic name is empty string, this field's value will instead\nbe the value of `realm_empty_topic_display_name` found in the\n[`POST /register`](/api/register-queue) response.\n\n**Changes**: Before 10.0 (feature level 334), `empty_topic_name`\nclient capability didn't exist and empty string as the topic name for\nchannel messages wasn't allowed.\n\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n",
                                                                                                                                    ),
                                                                                                                                  'unmuted_stream_msg?':
                                                                                                                                    type(
                                                                                                                                      'boolean',
                                                                                                                                    ).describe(
                                                                                                                                      '**Deprecated** internal implementation detail. Clients should\nignore this field as it will be removed in the future.\n',
                                                                                                                                    ),
                                                                                                                                  '+': 'reject',
                                                                                                                                },
                                                                                                                              ).describe(
                                                                                                                                '`{message_id}`: Object containing details about the\nmessage with the specified ID.\n',
                                                                                                                              ),
                                                                                                                          },
                                                                                                                        ).describe(
                                                                                                                          'Only present if the specified `flag` is `"read"`.\n\nA set of data structures describing the messages that\nare being marked as unread with additional details to\nallow clients to update the `unread_msgs` data\nstructure for these messages (which may not be\notherwise known to the client).\n\n**Changes**: New in Zulip 5.0 (feature level 121). Previously,\nmarking already read messages as unread was not\nsupported by the Zulip API.\n',
                                                                                                                        ),
                                                                                                                      '+': 'reject',
                                                                                                                    },
                                                                                                                  ).describe(
                                                                                                                    'Event sent to a user when [message flags][message-flags] are\nremoved from messages.\n\nSee the description for the [`update_message_flags` op:\n`add`](/api/get-events#update_message_flags-add) event for\nmore details about these events.\n\n[message-flags]: /api/update-message-flags#available-flags\n',
                                                                                                                  ),
                                                                                                                ),
                                                                                                              ).or(
                                                                                                                type(
                                                                                                                  {
                                                                                                                    'id?':
                                                                                                                      EventIdSchemaSchema,
                                                                                                                    'type?':
                                                                                                                      type(
                                                                                                                        EventTypeSchemaSchema,
                                                                                                                      ).and(
                                                                                                                        "'user_group'",
                                                                                                                      ),
                                                                                                                    'op?':
                                                                                                                      "'add'",
                                                                                                                    'group?':
                                                                                                                      UserGroupSchema,
                                                                                                                    '+': 'reject',
                                                                                                                  },
                                                                                                                ).describe(
                                                                                                                  'Event sent to users in an organization when a [user group](/help/user-groups) is created.\n',
                                                                                                                ),
                                                                                                              ),
                                                                                                            ).or(
                                                                                                              type(
                                                                                                                {
                                                                                                                  'id?':
                                                                                                                    EventIdSchemaSchema,
                                                                                                                  'type?':
                                                                                                                    type(
                                                                                                                      EventTypeSchemaSchema,
                                                                                                                    ).and(
                                                                                                                      "'user_group'",
                                                                                                                    ),
                                                                                                                  'op?':
                                                                                                                    "'update'",
                                                                                                                  'group_id?':
                                                                                                                    type(
                                                                                                                      'number.integer',
                                                                                                                    ).describe(
                                                                                                                      'The ID of the user group whose details have changed.\n',
                                                                                                                    ),
                                                                                                                  'data?':
                                                                                                                    type(
                                                                                                                      {
                                                                                                                        'name?':
                                                                                                                          type(
                                                                                                                            'string',
                                                                                                                          ).describe(
                                                                                                                            "The new name of the user group. Only present if the group's name changed.\n",
                                                                                                                          ),
                                                                                                                        'description?':
                                                                                                                          type(
                                                                                                                            'string',
                                                                                                                          ).describe(
                                                                                                                            'The new description of the group. Only present if the description\nchanged.\n',
                                                                                                                          ),
                                                                                                                        'can_add_members_group?':
                                                                                                                          type(
                                                                                                                            GroupSettingValueSchema,
                                                                                                                          ).and(
                                                                                                                            type(
                                                                                                                              'unknown',
                                                                                                                            ).describe(
                                                                                                                              'A [group-setting value][setting-values] defining the set of users who\nhave permission to add members to this group. Only present if this user\ngroup permission setting changed.\n\n**Changes**: New in Zulip 10.0 (feature level 305). Previously, this\npermission was controlled by the `can_manage_group` setting.\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n',
                                                                                                                            ),
                                                                                                                          ),
                                                                                                                        'can_join_group?':
                                                                                                                          type(
                                                                                                                            GroupSettingValueSchema,
                                                                                                                          ).and(
                                                                                                                            type(
                                                                                                                              'unknown',
                                                                                                                            ).describe(
                                                                                                                              'A [group-setting value][setting-values] defining the set of users who\nhave permission to join this group. Only present if this user group\npermission setting changed.\n\n**Changes**: New in Zulip 10.0 (feature level 301).\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n',
                                                                                                                            ),
                                                                                                                          ),
                                                                                                                        'can_leave_group?':
                                                                                                                          type(
                                                                                                                            GroupSettingValueSchema,
                                                                                                                          ).and(
                                                                                                                            type(
                                                                                                                              'unknown',
                                                                                                                            ).describe(
                                                                                                                              'A [group-setting value][setting-values] defining the set of users who\nhave permission to leave this group. Only present if this user group\npermission setting changed.\n\n**Changes**: New in Zulip 10.0 (feature level 308).\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n',
                                                                                                                            ),
                                                                                                                          ),
                                                                                                                        'can_manage_group?':
                                                                                                                          type(
                                                                                                                            GroupSettingValueSchema,
                                                                                                                          ).and(
                                                                                                                            type(
                                                                                                                              'unknown',
                                                                                                                            ).describe(
                                                                                                                              'A [group-setting value][setting-values] defining the set of users who\nhave permission to [manage this group][manage-user-groups]. Only present\nif this user group permission setting changed.\n\n**Changes**: New in Zulip 10.0 (feature level 283).\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n[manage-user-groups]: /help/manage-user-groups\n',
                                                                                                                            ),
                                                                                                                          ),
                                                                                                                        'can_mention_group?':
                                                                                                                          type(
                                                                                                                            GroupSettingValueSchema,
                                                                                                                          ).and(
                                                                                                                            type(
                                                                                                                              'unknown',
                                                                                                                            ).describe(
                                                                                                                              'A [group-setting value][setting-values] defining the set of users who\nhave permission to [mention this user group][mentions]. Only present\nif this user group permission setting changed.\n\n**Changes**: Before Zulip 9.0 (feature level 258), this setting was\nalways the integer form of a [group-setting value][setting-values].\n\nBefore Zulip 8.0 (feature level 198), this setting was named\n`can_mention_group_id`.\n\nNew in Zulip 8.0 (feature level 191). Previously, groups could be\nmentioned only if they were not [system groups][system-groups].\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n[mentions]: /help/mention-a-user-or-group\n',
                                                                                                                            ),
                                                                                                                          ),
                                                                                                                        'can_remove_members_group?':
                                                                                                                          type(
                                                                                                                            GroupSettingValueSchema,
                                                                                                                          ).and(
                                                                                                                            type(
                                                                                                                              'unknown',
                                                                                                                            ).describe(
                                                                                                                              'A [group-setting value][setting-values] defining the set of users who\nhave permission to remove members from this group. Only present if this\nuser group permission setting changed.\n\n**Changes**: New in Zulip 10.0 (feature level 324). Previously, this\npermission was controlled by the `can_manage_group` setting.\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n',
                                                                                                                            ),
                                                                                                                          ),
                                                                                                                        'deactivated?':
                                                                                                                          type(
                                                                                                                            'boolean',
                                                                                                                          ).describe(
                                                                                                                            'Whether the user group is deactivated. Deactivated groups\ncannot be used as a subgroup of another group or used for\nany other purpose.\n\n**Changes**: New in Zulip 10.0 (feature level 290).\n',
                                                                                                                          ),
                                                                                                                        '+': 'reject',
                                                                                                                      },
                                                                                                                    ).describe(
                                                                                                                      'Dictionary containing the changed details of the user group.\n',
                                                                                                                    ),
                                                                                                                  '+': 'reject',
                                                                                                                },
                                                                                                              ).describe(
                                                                                                                'Event sent to all users in a Zulip organization\nwhen a property of a user group is changed.\n\nFor group deactivation and reactivation, this event\nis only sent if `include_deactivated_groups` client\ncapability is set to `true`.\n\nApart from the reactivation event described above,\nfor an already deactivated group only the event for\nrenaming the group is affected by the\n`include_deactivated_groups` client capability. It\nis not sent to clients with the capability set to\n`false`. Events for other property changes to a\ndeactivated group, such as description and permission\nsettings, are sent to every client regardless of the\n`include_deactivated_groups` client capability.\n\nThis event is also sent when deactivating or reactivating\na user for settings set to anonymous user groups which the\nuser is direct member of. When deactivating the user, event\nis only sent to users who cannot access the deactivated user.\n\n**Changes**: Starting with Zulip 10.0 (feature level 303), this\nevent can also be sent when deactivating or reactivating a user.\n\nPrior to Zulip 10.0 (feature level 294), this event was sent to\nall clients when a user group was deactivated.\n',
                                                                                                              ),
                                                                                                            ),
                                                                                                          ).or(
                                                                                                            type(
                                                                                                              {
                                                                                                                'id?':
                                                                                                                  EventIdSchemaSchema,
                                                                                                                'type?':
                                                                                                                  type(
                                                                                                                    EventTypeSchemaSchema,
                                                                                                                  ).and(
                                                                                                                    "'user_group'",
                                                                                                                  ),
                                                                                                                'op?':
                                                                                                                  "'add_members'",
                                                                                                                'group_id?':
                                                                                                                  type(
                                                                                                                    'number.integer',
                                                                                                                  ).describe(
                                                                                                                    'The ID of the user group with new members.\n',
                                                                                                                  ),
                                                                                                                'user_ids?':
                                                                                                                  type(
                                                                                                                    'number.integer[]',
                                                                                                                  ).describe(
                                                                                                                    'Array containing the IDs of the users who have been added\nto the user group.\n',
                                                                                                                  ),
                                                                                                                '+': 'reject',
                                                                                                              },
                                                                                                            ).describe(
                                                                                                              'Event sent to all users when users have been added to a user group.\n\nThis event is also sent when reactivating a user for all the user\ngroups the reactivated user was a member of before being deactivated.\n\n**Changes**: Starting with Zulip 10.0 (feature level 303), this\nevent can also be sent when reactivating a user.\n',
                                                                                                            ),
                                                                                                          ),
                                                                                                        ).or(
                                                                                                          type(
                                                                                                            {
                                                                                                              'id?':
                                                                                                                EventIdSchemaSchema,
                                                                                                              'type?':
                                                                                                                type(
                                                                                                                  EventTypeSchemaSchema,
                                                                                                                ).and(
                                                                                                                  "'user_group'",
                                                                                                                ),
                                                                                                              'op?':
                                                                                                                "'remove_members'",
                                                                                                              'group_id?':
                                                                                                                type(
                                                                                                                  'number.integer',
                                                                                                                ).describe(
                                                                                                                  'The ID of the user group whose details have changed.\n',
                                                                                                                ),
                                                                                                              'user_ids?':
                                                                                                                type(
                                                                                                                  'number.integer[]',
                                                                                                                ).describe(
                                                                                                                  'Array containing the IDs of the users who have been removed\nfrom the user group.\n',
                                                                                                                ),
                                                                                                              '+': 'reject',
                                                                                                            },
                                                                                                          ).describe(
                                                                                                            'Event sent to all users when users have been removed from\na user group.\n\nThis event is also sent when deactivating a user, for all\nthe user groups the deactivated user is a member of, but only\nto the users who cannot access the deactivated user.\n\n**Changes**: Starting with Zulip 10.0 (feature level 303),\nthis event can also be sent when deactivating a user.\n',
                                                                                                          ),
                                                                                                        ),
                                                                                                      ).or(
                                                                                                        type(
                                                                                                          {
                                                                                                            'id?':
                                                                                                              EventIdSchemaSchema,
                                                                                                            'type?':
                                                                                                              type(
                                                                                                                EventTypeSchemaSchema,
                                                                                                              ).and(
                                                                                                                "'user_group'",
                                                                                                              ),
                                                                                                            'op?':
                                                                                                              "'add_subgroups'",
                                                                                                            'group_id?':
                                                                                                              type(
                                                                                                                'number.integer',
                                                                                                              ).describe(
                                                                                                                'The ID of the user group whose details have changed.\n',
                                                                                                              ),
                                                                                                            'direct_subgroup_ids?':
                                                                                                              type(
                                                                                                                'number.integer[]',
                                                                                                              ).describe(
                                                                                                                'Array containing the IDs of the subgroups that have been added\nto the user group.\n\n**Changes**: New in Zulip 6.0 (feature level 131).\nPreviously, this was called `subgroup_ids`, but\nclients can ignore older events as this feature level\npredates subgroups being fully implemented.\n',
                                                                                                              ),
                                                                                                            '+': 'reject',
                                                                                                          },
                                                                                                        ).describe(
                                                                                                          'Event sent to all users when subgroups have been added to\na user group.\n\n**Changes**: New in Zulip 6.0 (feature level 127).\n',
                                                                                                        ),
                                                                                                      ),
                                                                                                    ).or(
                                                                                                      type(
                                                                                                        {
                                                                                                          'id?':
                                                                                                            EventIdSchemaSchema,
                                                                                                          'type?':
                                                                                                            type(
                                                                                                              EventTypeSchemaSchema,
                                                                                                            ).and(
                                                                                                              "'user_group'",
                                                                                                            ),
                                                                                                          'op?':
                                                                                                            "'remove_subgroups'",
                                                                                                          'group_id?':
                                                                                                            type(
                                                                                                              'number.integer',
                                                                                                            ).describe(
                                                                                                              'The ID of the user group whose details have changed.\n',
                                                                                                            ),
                                                                                                          'direct_subgroup_ids?':
                                                                                                            type(
                                                                                                              'number.integer[]',
                                                                                                            ).describe(
                                                                                                              'Array containing the IDs of the subgroups that have been\nremoved from the user group.\n\n**Changes**: New in Zulip 6.0 (feature level 131).\nPreviously, this was called `subgroup_ids`, but\nclients can ignore older events as this feature level\npredates subgroups being fully implemented.\n',
                                                                                                            ),
                                                                                                          '+': 'reject',
                                                                                                        },
                                                                                                      ).describe(
                                                                                                        'Event sent to all users when subgroups have been removed from\na user group.\n\n**Changes**: New in Zulip 6.0 (feature level 127).\n',
                                                                                                      ),
                                                                                                    ),
                                                                                                  ).or(
                                                                                                    type(
                                                                                                      {
                                                                                                        'id?':
                                                                                                          EventIdSchemaSchema,
                                                                                                        'type?':
                                                                                                          type(
                                                                                                            EventTypeSchemaSchema,
                                                                                                          ).and(
                                                                                                            "'user_group'",
                                                                                                          ),
                                                                                                        'op?':
                                                                                                          "'remove'",
                                                                                                        'group_id?':
                                                                                                          type(
                                                                                                            'number.integer',
                                                                                                          ).describe(
                                                                                                            'The ID of the group which has been deleted.\n',
                                                                                                          ),
                                                                                                        '+': 'reject',
                                                                                                      },
                                                                                                    ).describe(
                                                                                                      'Event sent when a user group is deactivated but only to clients\nwith `include_deactivated_groups` client capability set to `false`.\n\n**Changes**: Prior to Zulip 10.0 (feature level 294), this\nevent was sent when a user group was deleted.\n',
                                                                                                    ),
                                                                                                  ),
                                                                                                ).or(
                                                                                                  type(
                                                                                                    {
                                                                                                      'id?':
                                                                                                        EventIdSchemaSchema,
                                                                                                      'type?':
                                                                                                        type(
                                                                                                          EventTypeSchemaSchema,
                                                                                                        ).and(
                                                                                                          "'realm_linkifiers'",
                                                                                                        ),
                                                                                                      'realm_linkifiers?':
                                                                                                        type(
                                                                                                          type(
                                                                                                            {
                                                                                                              'pattern?':
                                                                                                                type(
                                                                                                                  'string',
                                                                                                                ).describe(
                                                                                                                  'The [Python regular expression](https://docs.python.org/3/howto/regex.html)\nthat represents the pattern that should be linkified by this linkifier.\n',
                                                                                                                ),
                                                                                                              'url_template?':
                                                                                                                type(
                                                                                                                  'string',
                                                                                                                ).describe(
                                                                                                                  'The [RFC 6570](https://www.rfc-editor.org/rfc/rfc6570.html) compliant\nURL template to be used for linkifying matches.\n\n**Changes**: New in Zulip 7.0 (feature level 176). This replaced `url_format`,\nwhich contained a URL format string.\n',
                                                                                                                ),
                                                                                                              'id?':
                                                                                                                type(
                                                                                                                  'number.integer',
                                                                                                                ).describe(
                                                                                                                  'The ID of the linkifier.\n',
                                                                                                                ),
                                                                                                              'example_input?':
                                                                                                                type(
                                                                                                                  'string | null',
                                                                                                                ).describe(
                                                                                                                  "An example input string that matches the linkifier's pattern.\nThis is required for reverse linkifiers.\n\n**Changes**: New in Zulip 12.0 (feature level 471).\n",
                                                                                                                ),
                                                                                                              'reverse_template?':
                                                                                                                type(
                                                                                                                  'string | null',
                                                                                                                ).describe(
                                                                                                                  'A simple template using `{variable}` for variables that can\nbe used to generate the Markdown linkifier syntax, given a\nURL matching the URL template.\n\n`{{ "{{/}}" }}` can be used for literal `{/}` characters.\n\n**Changes**: New in Zulip 12.0 (feature level 471).\n',
                                                                                                                ),
                                                                                                              'alternative_url_templates?':
                                                                                                                type(
                                                                                                                  'string[]',
                                                                                                                ).describe(
                                                                                                                  'An array of additional [RFC 6570][rfc6570] compliant URL\ntemplate strings that are used for reverse linkification\n(converting pasted URLs to linkifier pattern text). These\ntemplates have no effect on forward linkification.\n\n[rfc6570]: https://www.rfc-editor.org/rfc/rfc6570.html\n\n**Changes**: New in Zulip 12.0 (feature level e2b257).\n',
                                                                                                                ),
                                                                                                              '+': 'reject',
                                                                                                            },
                                                                                                          ),
                                                                                                        )
                                                                                                          .array()
                                                                                                          .describe(
                                                                                                            'An ordered array of dictionaries where each dictionary contains\ndetails about a single linkifier.\n\nClients should always process linkifiers in the order given;\nthis is important if the realm has linkifiers with overlapping\npatterns. The order can be modified using [`PATCH\n/realm/linkifiers`](/api/reorder-linkifiers).\n',
                                                                                                          ),
                                                                                                      '+': 'reject',
                                                                                                    },
                                                                                                  ).describe(
                                                                                                    'Event sent to all users in a Zulip organization when the\nset of configured [linkifiers](/help/add-a-custom-linkifier)\nfor the organization has changed.\n\nProcessing this event is important for doing Markdown local echo\ncorrectly.\n\nClients will not receive this event unless the event queue is\nregistered with the client capability\n`{"linkifier_url_template": true}`.\nSee [`POST /register`](/api/register-queue#parameter-client_capabilities)\nfor how client capabilities can be specified.\n\n**Changes**: Before Zulip 7.0 (feature level 176), the\n`linkifier_url_template` client capability was not required. The\nrequirement was added because linkifiers were updated to contain\na URL template instead of a URL format string, which was not a\nbackwards-compatible change.\n\nNew in Zulip 4.0 (feature level 54), replacing the deprecated\n`realm_filters` event type.\n',
                                                                                                  ),
                                                                                                ),
                                                                                              ).or(
                                                                                                type(
                                                                                                  {
                                                                                                    'id?':
                                                                                                      EventIdSchemaSchema,
                                                                                                    'type?':
                                                                                                      type(
                                                                                                        EventTypeSchemaSchema,
                                                                                                      ).and(
                                                                                                        "'realm_filters'",
                                                                                                      ),
                                                                                                    'realm_filters?':
                                                                                                      type(
                                                                                                        type(
                                                                                                          'number.integer | string',
                                                                                                        ).array(),
                                                                                                      )
                                                                                                        .array()
                                                                                                        .describe(
                                                                                                          'An array of tuples, where each tuple described a linkifier. The first\nelement of the tuple was a string regex pattern which represented the\npattern to be linkified on matching, for example `"#(?P<id>[123])"`.\nThe second element was the URL format string that the pattern should be\nlinkified with. A URL format string for the above example would be\n`"https://realm.com/my_realm_filter/%(id)s"`. And the third element\nwas the ID of the realm filter.\n',
                                                                                                        ),
                                                                                                    '+': 'reject',
                                                                                                  },
                                                                                                ).describe(
                                                                                                  'Legacy event type that is no longer sent to clients. Previously, sent\nto all users in a Zulip organization when the set of configured\n[linkifiers](/help/add-a-custom-linkifier) for the organization was\nchanged.\n\n**Changes**: Prior to Zulip 7.0 (feature level 176), this event type\nwas sent to clients.\n\n**Deprecated** in Zulip 4.0 (feature level 54), and replaced by the\n`realm_linkifiers` event type, which has a clearer name and format.\n',
                                                                                                ),
                                                                                              ),
                                                                                            ).or(
                                                                                              type({
                                                                                                'id?':
                                                                                                  EventIdSchemaSchema,
                                                                                                'type?':
                                                                                                  type(
                                                                                                    EventTypeSchemaSchema,
                                                                                                  ).and(
                                                                                                    "'realm_playgrounds'",
                                                                                                  ),
                                                                                                'realm_playgrounds?':
                                                                                                  type(
                                                                                                    RealmPlaygroundSchema,
                                                                                                  )
                                                                                                    .array()
                                                                                                    .describe(
                                                                                                      'An array of dictionaries where each dictionary contains\ndata about a single playground entry.\n',
                                                                                                    ),
                                                                                                '+': 'reject',
                                                                                              }).describe(
                                                                                                'Event sent to all users in a Zulip organization when the\nset of configured [code playgrounds](/help/code-blocks#code-playgrounds)\nfor the organization has changed.\n\n**Changes**: New in Zulip 4.0 (feature level 49).\n',
                                                                                              ),
                                                                                            ),
                                                                                          ).or(
                                                                                            type({
                                                                                              'id?':
                                                                                                EventIdSchemaSchema,
                                                                                              'type?':
                                                                                                type(
                                                                                                  EventTypeSchemaSchema,
                                                                                                ).and(
                                                                                                  "'realm_emoji'",
                                                                                                ),
                                                                                              'op?':
                                                                                                "'add'",
                                                                                              'emoji?':
                                                                                                RealmEmojiSchema,
                                                                                              '+': 'reject',
                                                                                            }).describe(
                                                                                              'Event sent to all users in a Zulip organization when\na [custom emoji](/help/custom-emoji) has been added.\n\nOnly sent to clients that set the\n`individual_emoji_changes` client capability.\n\n**Changes**: New in Zulip 12.0 (feature level 491),\nreplacing half of the functionality of the\n`realm_emoji/update` event.\n',
                                                                                            ),
                                                                                          ),
                                                                                        ).or(
                                                                                          type({
                                                                                            id: EventIdSchemaSchema,
                                                                                            type: type(
                                                                                              EventTypeSchemaSchema,
                                                                                            ).and(
                                                                                              "'realm_emoji'",
                                                                                            ),
                                                                                            op: "'update_one'",
                                                                                            emoji_id:
                                                                                              type(
                                                                                                'string',
                                                                                              ).describe(
                                                                                                'The ID of the custom emoji being updated.\n',
                                                                                              ),
                                                                                            data: type(
                                                                                              {
                                                                                                'deactivated?':
                                                                                                  type(
                                                                                                    'boolean',
                                                                                                  ).describe(
                                                                                                    'Whether the custom emoji has been deactivated.\n',
                                                                                                  ),
                                                                                                '+': 'reject',
                                                                                              },
                                                                                            ).describe(
                                                                                              'And object containing the properties that have changed.\n',
                                                                                            ),
                                                                                            '+': 'reject',
                                                                                          }).describe(
                                                                                            'Event sent to all users in a Zulip organization when\na property of a [custom emoji](/help/custom-emoji) has\nbeen changed. Only the fields being updated are included\nin the event.\n\nCurrently, the only property that can be updated is\n`deactivated`, but this may be extended in the future.\n\nOnly sent to clients that set the\n`individual_emoji_changes` client capability.\n\n**Changes**: New in Zulip 12.0 (feature level 491),\nreplacing half of the functionality of the\n`realm_emoji/update` event.\n',
                                                                                          ),
                                                                                        ),
                                                                                      ).or(
                                                                                        type({
                                                                                          'id?':
                                                                                            EventIdSchemaSchema,
                                                                                          'type?':
                                                                                            type(
                                                                                              EventTypeSchemaSchema,
                                                                                            ).and(
                                                                                              "'realm_emoji'",
                                                                                            ),
                                                                                          'op?':
                                                                                            "'update'",
                                                                                          'realm_emoji?':
                                                                                            type({
                                                                                              '[string]':
                                                                                                RealmEmojiSchema,
                                                                                            }).describe(
                                                                                              'An object in which keys are RealmEmoji ids, and the\nvalues describe the custom emoji for that id.\n',
                                                                                            ),
                                                                                          '+': 'reject',
                                                                                        }).describe(
                                                                                          'Event sent to all users in a Zulip organization when\na [custom emoji](/help/custom-emoji) has been updated,\ntypically when a new emoji has been added or an old one\nhas been deactivated. The event contains all custom emoji\nconfigured for the organization, not just the updated\ncustom emoji.\n\nThis legacy event is sent to clients that do not set\nthe `individual_emoji_changes` client capability.\n\n**Changes**: Before Zulip 12.0 (feature level\n491), this was the only format of\n`realm_emoji` event sent. Clients should set the\n`individual_emoji_changes` capability and handle\n`realm_emoji/add` and `realm_emoji/edit` events\ninstead.\n',
                                                                                        ),
                                                                                      ),
                                                                                    ).or(
                                                                                      type({
                                                                                        'id?':
                                                                                          EventIdSchemaSchema,
                                                                                        'type?':
                                                                                          type(
                                                                                            EventTypeSchemaSchema,
                                                                                          ).and(
                                                                                            "'realm_domains'",
                                                                                          ),
                                                                                        'op?':
                                                                                          "'add'",
                                                                                        'realm_domain?':
                                                                                          type(
                                                                                            RealmDomainSchema,
                                                                                          ).and(
                                                                                            type(
                                                                                              'unknown',
                                                                                            ).describe(
                                                                                              'Object containing details of the newly added domain.\n',
                                                                                            ),
                                                                                          ),
                                                                                        '+': 'reject',
                                                                                      }).describe(
                                                                                        'Event sent to all users in a Zulip organization when a new domain has been\nadded to the set of [allowed domains for account creation and email\nchanges](/help/restrict-account-creation#configuring-email-domain-restrictions).\n',
                                                                                      ),
                                                                                    ),
                                                                                  ).or(
                                                                                    type({
                                                                                      'id?':
                                                                                        EventIdSchemaSchema,
                                                                                      'type?':
                                                                                        type(
                                                                                          EventTypeSchemaSchema,
                                                                                        ).and(
                                                                                          "'realm_domains'",
                                                                                        ),
                                                                                      'op?':
                                                                                        "'change'",
                                                                                      'realm_domain?':
                                                                                        type(
                                                                                          RealmDomainSchema,
                                                                                        ).and(
                                                                                          type(
                                                                                            'unknown',
                                                                                          ).describe(
                                                                                            'Object containing details of the edited domain.\n',
                                                                                          ),
                                                                                        ),
                                                                                      '+': 'reject',
                                                                                    }).describe(
                                                                                      'Event sent to all users in a Zulip organization when the set of\n[allowed domains for account creation and email\nchanges](/help/restrict-account-creation#configuring-email-domain-restrictions)\nhas changed.\n',
                                                                                    ),
                                                                                  ),
                                                                                ).or(
                                                                                  type({
                                                                                    'id?':
                                                                                      EventIdSchemaSchema,
                                                                                    'type?':
                                                                                      type(
                                                                                        EventTypeSchemaSchema,
                                                                                      ).and(
                                                                                        "'realm_domains'",
                                                                                      ),
                                                                                    'op?':
                                                                                      "'remove'",
                                                                                    'domain?': type(
                                                                                      'string',
                                                                                    ).describe(
                                                                                      'The domain to be removed.\n',
                                                                                    ),
                                                                                    '+': 'reject',
                                                                                  }).describe(
                                                                                    'Event sent to all users in a Zulip organization when a domain has been\nremoved from the set of [allowed domains for account creation and email\nchanges](/help/restrict-account-creation#configuring-email-domain-restrictions).\n',
                                                                                  ),
                                                                                ),
                                                                              ).or(
                                                                                type({
                                                                                  'id?':
                                                                                    EventIdSchemaSchema,
                                                                                  'type?':
                                                                                    type(
                                                                                      EventTypeSchemaSchema,
                                                                                    ).and(
                                                                                      "'realm_export'",
                                                                                    ),
                                                                                  'exports?': type(
                                                                                    RealmExportSchema,
                                                                                  )
                                                                                    .array()
                                                                                    .describe(
                                                                                      'An array of dictionaries where each dictionary contains\ndetails about a data export of the organization.\n\n**Changes**: Prior to Zulip 10.0 (feature level 304), `export_type`\nparameter was not present as only public data export was supported via API.\n',
                                                                                    ),
                                                                                  '+': 'reject',
                                                                                }).describe(
                                                                                  'Event sent to organization administrators when the\nstatus of a public or standard\n[data export](/help/export-your-organization)\nin the organization changes.\n',
                                                                                ),
                                                                              ),
                                                                            ).or(
                                                                              type({
                                                                                'id?':
                                                                                  EventIdSchemaSchema,
                                                                                'type?':
                                                                                  type(
                                                                                    EventTypeSchemaSchema,
                                                                                  ).and(
                                                                                    "'realm_export_consent'",
                                                                                  ),
                                                                                'user_id?': type(
                                                                                  'number.integer',
                                                                                ).describe(
                                                                                  'The ID of the user whose setting was changed.\n',
                                                                                ),
                                                                                'consented?': type(
                                                                                  'boolean',
                                                                                ).describe(
                                                                                  'Whether the user has consented for their private data export.\n',
                                                                                ),
                                                                                '+': 'reject',
                                                                              }).describe(
                                                                                'Event sent to administrators when the [data export\nconsent][help-export-consent] status for a user changes, whether due\nto a user changing their consent preferences or a user being created\nor reactivated (since user creation/activation events do not contain\nthese data).\n\n[help-export-consent]: /help/export-your-organization#configure-whether-administrators-can-export-your-private-data\n\n**Changes**: New in Zulip 10.0 (feature level 312). Previously,\nthere was not event available to administrators with these data.\n',
                                                                              ),
                                                                            ),
                                                                          ).or(
                                                                            type({
                                                                              'id?':
                                                                                EventIdSchemaSchema,
                                                                              'type?':
                                                                                type(
                                                                                  EventTypeSchemaSchema,
                                                                                ).and(
                                                                                  "'realm_bot'",
                                                                                ),
                                                                              'op?': "'add'",
                                                                              'bot?': BotSchema,
                                                                              '+': 'reject',
                                                                            }).describe(
                                                                              'Event sent to users who can administer a newly created bot\nuser. Clients will also receive a `realm_user` event that\ncontains basic details (but not the API key).\n\nThe `realm_user` events are sufficient for clients that\nonly need to interact with the bot; this `realm_bot` event\ntype is relevant only for administering bots.\n\nOnly organization administrators and the user who owns the bot will\nreceive this event.\n',
                                                                            ),
                                                                          ),
                                                                        ).or(
                                                                          type({
                                                                            'id?':
                                                                              EventIdSchemaSchema,
                                                                            'type?':
                                                                              type(
                                                                                EventTypeSchemaSchema,
                                                                              ).and("'realm_bot'"),
                                                                            'op?': "'update'",
                                                                            'bot?': type(
                                                                              type(
                                                                                'unknown',
                                                                              ).describe(
                                                                                'Object containing details about the changed bot.\nIt contains two properties: the user ID of the bot and\nthe property to be changed. The changed property is one\nof the remaining properties listed below.\n',
                                                                              ),
                                                                            ).and(BasicBotSchema),
                                                                            '+': 'reject',
                                                                          }).describe(
                                                                            "Event sent to users who can administer a bot user when the bot is\nconfigured. Clients may also receive a `realm_user` event that\nfor changes in public data about the bot (name, etc.).\n\nThe `realm_user` events are sufficient for clients that\nonly need to interact with the bot; this `realm_bot` event\ntype is relevant only for administering bots.\n\nOnly organization administrators and the user who owns the bot will\nreceive this event.\n\n**Changes**: Starting from Zulip 12.0 (feature level 474),\nthis event is not sent when updating bot's avatar, email, name or\nowner and also when reactivating or deactivating a bot.\n\nStarting from Zulip 12.0 (feature level 474), this event is\nno longer sent when a bot's API key is regenerated. Clients now\nuse [`GET /bots/{bot_id}/api_key`](/api/get-bot-api-key) to get\napi key for the bot.\n",
                                                                          ),
                                                                        ),
                                                                      ).or(
                                                                        type({
                                                                          'id?':
                                                                            EventIdSchemaSchema,
                                                                          'type?':
                                                                            type(
                                                                              EventTypeSchemaSchema,
                                                                            ).and("'realm_bot'"),
                                                                          'op?': "'remove'",
                                                                          'bot?': type({
                                                                            'user_id?': type(
                                                                              'number.integer',
                                                                            ).describe(
                                                                              'The user ID of the deactivated bot.\n',
                                                                            ),
                                                                            'full_name?': type(
                                                                              'string',
                                                                            ).describe(
                                                                              'The full name of the deactivated bot.\n',
                                                                            ),
                                                                            '+': 'reject',
                                                                          }).describe(
                                                                            'Object containing details about the deactivated bot.\n',
                                                                          ),
                                                                          '+': 'reject',
                                                                        }).describe(
                                                                          'Event sent to all users when a bot has been deactivated.\n\n**Changes**: Deprecated and no longer sent since Zulip 8.0 (feature level 222).\n\nPreviously, this event was sent to all users in a Zulip organization when a\nbot was deactivated.\n',
                                                                        ),
                                                                      ),
                                                                    ).or(
                                                                      type({
                                                                        'id?': EventIdSchemaSchema,
                                                                        'type?':
                                                                          type(
                                                                            EventTypeSchemaSchema,
                                                                          ).and("'realm_bot'"),
                                                                        'op?': "'delete'",
                                                                        'bot?': type({
                                                                          'user_id?': type(
                                                                            'number.integer',
                                                                          ).describe(
                                                                            'The user ID of the bot.\n',
                                                                          ),
                                                                          '+': 'reject',
                                                                        }).describe(
                                                                          'Object containing details about the bot.\n',
                                                                        ),
                                                                        '+': 'reject',
                                                                      }).describe(
                                                                        "Event sent to the previous owner of a bot when the bot's\nowner is changed, unless the previous owner is an\norganization administrator or is deactivated.\n",
                                                                      ),
                                                                    ),
                                                                  ).or(
                                                                    type({
                                                                      'id?': EventIdSchemaSchema,
                                                                      'type?':
                                                                        type(
                                                                          EventTypeSchemaSchema,
                                                                        ).and("'realm'"),
                                                                      'op?': "'update'",
                                                                      'property?': type(
                                                                        'string',
                                                                      ).describe(
                                                                        'The name of the property that was changed.\n',
                                                                      ),
                                                                      'value?': type(
                                                                        'string | boolean | number.integer | null',
                                                                      ).describe(
                                                                        'The new value of the property.\n',
                                                                      ),
                                                                      '+': 'reject',
                                                                    }).describe(
                                                                      'The simpler of two possible event types sent to all users\nin a Zulip organization when the configuration of the\norganization (realm) has changed.\n\nOften individual settings are migrated from this format to\nthe [realm/update_dict](#realm-update_dict) event format when additional realm\nsettings are added whose values are coupled to each other\nin some way. The specific values supported by this event\ntype are documented in the [realm/update_dict](#realm-update_dict)\ndocumentation.\n\nA correct client implementation should convert these\nevents into the corresponding [realm/update_dict](#realm-update_dict)\nevent and then process that.\n\n**Changes**: Removed the `rendered_description` property in\nZulip 12.0 (feature level 464). It had been briefly present only\nsince feature level 462 and can be safely ignored by all clients.\n\nRemoved `extra_data` optional property in Zulip 10.0 (feature level 306).\nThe `extra_data` used to include an `upload_quota` field when changed\nproperty was `plan_type`. The server now sends a standard\n`realm/update_dict` event for plan changes.\n',
                                                                    ),
                                                                  ),
                                                                ).or(
                                                                  type({
                                                                    'id?': EventIdSchemaSchema,
                                                                    'type?':
                                                                      type(
                                                                        EventTypeSchemaSchema,
                                                                      ).and("'realm'"),
                                                                    'op?': "'deactivated'",
                                                                    'realm_id?': type(
                                                                      'number.integer',
                                                                    ).describe(
                                                                      'The ID of the deactivated realm.\n',
                                                                    ),
                                                                    '+': 'reject',
                                                                  }).describe(
                                                                    'Event sent to all users in a Zulip organization when the\norganization (realm) is deactivated. Its main purpose is to\nflush active longpolling connections so clients can immediately\nshow the organization as deactivated.\n\nClients cannot rely on receiving this event, because they will\nno longer be able to authenticate to the Zulip API due to the\ndeactivation, and thus can miss it if they did not have an active\nlongpolling connection at the moment of deactivation.\n\nCorrect handling of realm deactivations requires that clients\nparse authentication errors from GET /events; if that is done\ncorrectly, the client can ignore this event type and rely on its\nhandling of the `GET /events` request it will do immediately\nafter processing this batch of events.\n',
                                                                  ),
                                                                ),
                                                              ).or(
                                                                type({
                                                                  'id?': EventIdSchemaSchema,
                                                                  'type?':
                                                                    type(EventTypeSchemaSchema).and(
                                                                      "'restart'",
                                                                    ),
                                                                  'zulip_version?': type(
                                                                    'string',
                                                                  ).describe(
                                                                    'The Zulip version number, in the format where this appears\nin the [server_settings](/api/get-server-settings) and\n[register](/api/register-queue) responses.\n\n**Changes**: New in Zulip 4.0 (feature level 59).\n',
                                                                  ),
                                                                  'zulip_merge_base?': type(
                                                                    'string',
                                                                  ).describe(
                                                                    'The Zulip merge base number, in the format where this appears\nin the [server_settings](/api/get-server-settings) and\n[register](/api/register-queue) responses.\n\n**Changes**: New in Zulip 5.0 (feature level 88).\n',
                                                                  ),
                                                                  'zulip_feature_level?': type(
                                                                    'number.integer',
                                                                  ).describe(
                                                                    "The [Zulip feature level](/api/changelog) of the server\nafter the restart.\n\nClients should use this to update their tracking of the\nserver's capabilities, and may choose to refetch their state\nand create a new event queue when the API feature level has\nchanged in a way that the client finds significant. Clients\nchoosing to do so must implement a random delay strategy to\nspread such restarts over 5 or more minutes to avoid creating\na synchronized thundering herd effect.\n\n**Changes**: New in Zulip 4.0 (feature level 59).\n",
                                                                  ),
                                                                  'server_generation?': type(
                                                                    'number.integer',
                                                                  ).describe(
                                                                    'The timestamp at which the server started.\n',
                                                                  ),
                                                                  '+': 'reject',
                                                                }).describe(
                                                                  "Event sent to all the users whenever the Zulip server restarts.\n\nSpecifically, this event is sent whenever the Tornado process\nfor the user is restarted; in particular, this will always happen\nwhen the Zulip server is upgraded.\n\nClients should use this event to update their tracking of the\nserver's capabilities, and to decide if they wish to get a new\nevent queue after a server upgrade. Clients doing so must\nimplement a random delay strategy to spread such restarts over 5\nminutes or more to avoid creating a synchronized thundering herd\neffect.\n\n**Changes**: Removed the `immediate` flag, which was only used by\nweb clients in development, in Zulip 9.0 (feature level 240).\n",
                                                                ),
                                                              ),
                                                            ).or(
                                                              type({
                                                                'id?': EventIdSchemaSchema,
                                                                'type?':
                                                                  type(EventTypeSchemaSchema).and(
                                                                    "'web_reload_client'",
                                                                  ),
                                                                'immediate?': type(
                                                                  'boolean',
                                                                ).describe(
                                                                  'Whether the client should fetch a new event queue immediately,\nrather than using a backoff strategy to avoid thundering herds.\nA Zulip development server uses this parameter to reload\nclients immediately.\n',
                                                                ),
                                                                '+': 'reject',
                                                              }).describe(
                                                                'An event which signals the official Zulip web/desktop app to update,\nby reloading the page and fetching a new queue; this will generally\nfollow a `restart` event. Clients which do not obtain their code\nfrom the server (e.g. mobile and terminal clients, which store their\ncode locally) should ignore this event.\n\nClients choosing to reload the application must implement a random\ndelay strategy to spread such restarts over 5 or more minutes to\navoid creating a synchronized thundering herd effect.\n\n**Changes**: New in Zulip 9.0 (feature level 240).\n',
                                                              ),
                                                            ),
                                                          ).or(
                                                            type({
                                                              'id?': EventIdSchemaSchema,
                                                              'type?':
                                                                type(EventTypeSchemaSchema).and(
                                                                  "'realm'",
                                                                ),
                                                              'op?': "'update_dict'",
                                                              'property?': type('string').describe(
                                                                'Always `"default"`. Present for backwards-compatibility with older\nclients that predate the `update_dict` event style.\n\n**Deprecated** and will be removed in a future release.\n',
                                                              ),
                                                              'data?': type({
                                                                'allow_message_editing?': type(
                                                                  'boolean',
                                                                ).describe(
                                                                  "Whether this organization's [message edit policy][config-message-editing]\nallows editing the content of messages.\n\nSee [`PATCH /messages/{message_id}`](/api/update-message) for details and\nhistory of how message editing permissions work.\n\n[config-message-editing]: /help/restrict-message-editing-and-deletion\n",
                                                                ),
                                                                'authentication_methods?': type({
                                                                  '[string]':
                                                                    RealmAuthenticationMethodSchema,
                                                                }).describe(
                                                                  'Dictionary of authentication method keys mapped to dictionaries that\ndescribe the properties of the named authentication method for the\norganization - its enabled status and availability for use by the\norganization.\n\nClients should use this to implement server-settings UI to change which\nmethods are enabled for the organization. For authentication UI itself,\nclients should use the pre-authentication metadata returned by\n[`GET /server_settings`](/api/get-server-settings).\n\n**Changes**: In Zulip 9.0 (feature level 243), the values in this\ndictionary were changed. Previously, the values were a simple boolean\nindicating whether the backend is enabled or not.\n',
                                                                ),
                                                                'can_access_all_users_group?': type(
                                                                  GroupSettingValueSchema,
                                                                ).and(
                                                                  type('unknown').describe(
                                                                    'A [group-setting value](/api/group-setting-values) defining the\nset of users who are allowed to access all users in the\norganization.\n\n**Changes**: Prior to Zulip 10.0 (feature level 314), this value used\nto be of type integer and did not accept anonymous user groups.\n\nNew in Zulip 8.0 (feature level 225).\n',
                                                                  ),
                                                                ),
                                                                'can_create_groups?': type(
                                                                  GroupSettingValueSchema,
                                                                ).and(
                                                                  type('unknown').describe(
                                                                    'A [group-setting value](/api/group-setting-values) defining\nthe set of users who have permission to create user\ngroups in this organization.\n\n**Changes**: New in Zulip 10.0 (feature level 299). Previously\n`user_group_edit_policy` field used to control the permission\nto create user groups.\n',
                                                                  ),
                                                                ),
                                                                'can_create_bots_group?': type(
                                                                  GroupSettingValueSchema,
                                                                ).and(
                                                                  type('unknown').describe(
                                                                    'A [group-setting value](/api/group-setting-values) defining\nthe set of users who have permission to create all types of bot users\nin the organization. See also `can_create_write_only_bots_group`.\n\n**Changes**: New in Zulip 10.0 (feature level 344). Previously, this\npermission was controlled by the enum `bot_creation_policy`. Values\nwere 1=Members, 2=Generic bots limited to administrators, 3=Administrators.\n',
                                                                  ),
                                                                ),
                                                                'can_create_write_only_bots_group?':
                                                                  type(GroupSettingValueSchema).and(
                                                                    type('unknown').describe(
                                                                      'A [group-setting value](/api/group-setting-values) defining\nthe set of users who have permission to create bot users that\ncan only send messages in the organization, i.e. incoming webhooks,\nin addition to the users who are present in `can_create_bots_group`.\n\n**Changes**: New in Zulip 10.0 (feature level 344). Previously, this\npermission was controlled by the enum `bot_creation_policy`. Values\nwere 1=Members, 2=Generic bots limited to administrators, 3=Administrators.\n',
                                                                    ),
                                                                  ),
                                                                'can_create_public_channel_group?':
                                                                  type(GroupSettingValueSchema).and(
                                                                    type('unknown').describe(
                                                                      'A [group-setting value](/api/group-setting-values) defining\nthe set of users who have permission to create public\nchannels in this organization.\n\n**Changes**: New in Zulip 9.0 (feature level 264). Previously\n`realm_create_public_stream_policy` field used to control the\npermission to create public channels.\n',
                                                                    ),
                                                                  ),
                                                                'can_create_private_channel_group?':
                                                                  type(GroupSettingValueSchema).and(
                                                                    type('unknown').describe(
                                                                      'A [group-setting value](/api/group-setting-values) defining\nthe set of users who have permission to create private\nchannels in this organization.\n\n**Changes**: New in Zulip 9.0 (feature level 266). Previously\n`realm_create_private_stream_policy` field used to control the\npermission to create private channels.\n',
                                                                    ),
                                                                  ),
                                                                'can_create_web_public_channel_group?':
                                                                  type(GroupSettingValueSchema).and(
                                                                    type('unknown').describe(
                                                                      'A [group-setting value](/api/group-setting-values) defining\nthe set of users who have permission to create web-public\nchannels in this organization.\n\n**Changes**: New in Zulip 10.0 (feature level 280). Previously\n`realm_create_web_public_stream_policy` field used to control\nthe permission to create web-public channels.\n',
                                                                    ),
                                                                  ),
                                                                'can_add_custom_emoji_group?': type(
                                                                  type('unknown').describe(
                                                                    'A [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to add custom emoji in the organization.\n\n**Changes**: New in Zulip 10.0 (feature level 307). Previously, this\npermission was controlled by the enum `add_custom_emoji_policy`. Values\nwere 1=Members, 2=Admins, 3=Full members, 4=Moderators.\n\nBefore Zulip 5.0 (feature level 85), the `realm_add_emoji_by_admins_only`\nboolean setting controlled this permission; `true` corresponded to `Admins`,\nand `false` to `Everyone`.\n',
                                                                  ),
                                                                ).and(GroupSettingValueSchema),
                                                                'can_add_subscribers_group?': type(
                                                                  type('unknown').describe(
                                                                    'A [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to add subscribers to channels in the organization.\n\n**Changes**: New in Zulip 10.0 (feature level 341). Previously, this\npermission was controlled by the enum `invite_to_stream_policy`. Values\nwere 1=Members, 2=Admins, 3=Full members, 4=Moderators.\n',
                                                                  ),
                                                                ).and(GroupSettingValueSchema),
                                                                'can_delete_any_message_group?':
                                                                  type(
                                                                    type('unknown').describe(
                                                                      'A [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to delete any message in the organization.\n\n**Changes**: New in Zulip 10.0 (feature level 281). Previously, this\npermission was limited to administrators only and was uneditable.\n',
                                                                    ),
                                                                  ).and(GroupSettingValueSchema),
                                                                'can_delete_own_message_group?':
                                                                  type(
                                                                    type('unknown').describe(
                                                                      'A [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to delete messages that they have sent in the\norganization.\n\n**Changes**: New in Zulip 10.0 (feature level 291). Previously, this\npermission was controlled by the enum `delete_own_message_policy`. Values\nwere 1=Members, 2=Admins, 3=Full members, 4=Moderators, 5=Everyone.\n\nBefore Zulip 5.0 (feature level 101), the `allow_message_deleting` boolean\nsetting controlled this permission; `true` corresponded to `Everyone`, and\n`false` to `Admins`.\n',
                                                                    ),
                                                                  ).and(GroupSettingValueSchema),
                                                                'can_set_delete_message_policy_group?':
                                                                  type(
                                                                    type('unknown').describe(
                                                                      'A [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to change per-channel `can_delete_any_message_group`\nand `can_delete_own_message_group` permission settings. Note that the user\nmust be a member of both this group and the `can_administer_channel_group`\nof the channel whose message delete settings they want to change.\n\nOrganization administrators can always change these settings of\nevery channel.\n\n**Changes**: New in Zulip 11.0 (feature level 407).\n',
                                                                    ),
                                                                  ).and(GroupSettingValueSchema),
                                                                'can_set_topics_policy_group?':
                                                                  type(
                                                                    type('unknown').describe(
                                                                      'A [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to change per-channel `topics_policy` setting. Note that\nthe user must be a member of both this group and the `can_administer_channel_group`\nof the channel whose `topics_policy` they want to change.\n\nOrganization administrators can always change the `topics_policy` setting of\nevery channel.\n\n**Changes**: New in Zulip 11.0 (feature level 392).\n',
                                                                    ),
                                                                  ).and(GroupSettingValueSchema),
                                                                'can_invite_users_group?': type(
                                                                  type('unknown').describe(
                                                                    'A [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to send email invitations for inviting other users\nto the organization.\n\n**Changes**: New in Zulip 10.0 (feature level 321). Previously, this\npermission was controlled by the enum `invite_to_realm_policy`. Values\nwere 1=Members, 2=Admins, 3=Full members, 4=Moderators, 6=Nobody.\n\nBefore Zulip 4.0 (feature level 50), the `invite_by_admins_only` boolean\nsetting controlled this permission; `true` corresponded to `Admins`, and\n`false` to `Members`.\n',
                                                                  ),
                                                                ).and(GroupSettingValueSchema),
                                                                'can_mention_many_users_group?':
                                                                  type(
                                                                    type('unknown').describe(
                                                                      'A [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to use wildcard mentions in large channels.\n\nAll users will receive a warning/reminder when using mentions in large\nchannels, even when permitted to do so.\n\n**Changes**: New in Zulip 10.0 (feature level 352). Previously, this\npermission was controlled by the enum `wildcard_mention_policy`.\n',
                                                                    ),
                                                                  ).and(GroupSettingValueSchema),
                                                                'can_move_messages_between_channels_group?':
                                                                  type(
                                                                    type('unknown').describe(
                                                                      'A [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to move messages from one channel to another\nin the organization.\n\n**Changes**: New in Zulip 10.0 (feature level 310). Previously, this\npermission was controlled by the enum `move_messages_between_streams_policy`.\nValues were 1=Members, 2=Admins, 3=Full members, 4=Moderators, 6=Nobody.\n\nIn Zulip 7.0 (feature level 159), `Nobody` was added as an option to\n`move_messages_between_streams_policy` enum.\n',
                                                                    ),
                                                                  ).and(GroupSettingValueSchema),
                                                                'can_move_messages_between_topics_group?':
                                                                  type(
                                                                    type('unknown').describe(
                                                                      'A [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to move messages from one topic to another\nwithin a channel in the organization.\n\n**Changes**: New in Zulip 10.0 (feature level 316). Previously, this\npermission was controlled by the enum `edit_topic_policy`. Values were\n1=Members, 2=Admins, 3=Full members, 4=Moderators, 5=Everyone, 6=Nobody.\n\nIn Zulip 7.0 (feature level 159), `Nobody` was added as an option to\n`edit_topic_policy` enum.\n',
                                                                    ),
                                                                  ).and(GroupSettingValueSchema),
                                                                'can_resolve_topics_group?': type(
                                                                  type('unknown').describe(
                                                                    'A [group-setting value](/api/group-setting-values) defining\nthe set of users who have permission to [resolve topics](/help/resolve-a-topic)\nin the organization.\n\n**Changes**: New in Zulip 10.0 (feature level 367). Previously, permission to\nresolve topics was controlled by the more general\ncan_move_messages_between_topics_group permission for moving messages.\n',
                                                                  ),
                                                                ).and(GroupSettingValueSchema),
                                                                'can_manage_all_groups?': type(
                                                                  GroupSettingValueSchema,
                                                                ).and(
                                                                  type('unknown').describe(
                                                                    'A [group-setting value](/api/group-setting-values)\ndefining the set of users who have permission to\nadminister all existing groups in this organization.\n\n**Changes**: Prior to Zulip 10.0 (feature level 305), only users who\nwere a member of the group or had the moderator role or above could\nexercise the permission on a given group.\n\nNew in Zulip 10.0 (feature level 299). Previously the\n`user_group_edit_policy` field controlled the permission\nto manage user groups. Valid values were as follows:\n\n- 1 = All members can create and edit user groups\n- 2 = Only organization administrators can create and edit\n  user groups\n- 3 = Only [full members][calc-full-member] can create and\n  edit user groups.\n- 4 = Only organization administrators and moderators can\n  create and edit user groups.\n\n[calc-full-member]: /api/roles-and-permissions#determining-if-a-user-is-a-full-member\n',
                                                                  ),
                                                                ),
                                                                'can_manage_billing_group?': type(
                                                                  type('unknown').describe(
                                                                    'A [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to manage plans and billing in the organization.\n\n**Changes**: New in Zulip 10.0 (feature level 363). Previously, only owners\nand users with `is_billing_admin` property set to `true` were allowed to\nmanage plans and billing.\n',
                                                                  ),
                                                                ).and(GroupSettingValueSchema),
                                                                'can_summarize_topics_group?': type(
                                                                  GroupSettingValueSchema,
                                                                ).and(
                                                                  type('unknown').describe(
                                                                    'A [group-setting value](/api/group-setting-values) defining the\nset of users who are allowed to use AI summarization.\n\n**Changes**: New in Zulip 10.0 (feature level 350).\n',
                                                                  ),
                                                                ),
                                                                'create_multiuse_invite_group?':
                                                                  type(GroupSettingValueSchema).and(
                                                                    type('unknown').describe(
                                                                      'A [group-setting value](/api/group-setting-values) defining the\nset of users who are allowed to create [reusable invitation\nlinks](/help/invite-new-users#create-a-reusable-invitation-link)\nto the organization.\n\n**Changes**: Prior to Zulip 10.0 (feature level 314), this value used\nto be of type integer and did not accept anonymous user groups.\n\nNew in Zulip 8.0 (feature level 209).\n',
                                                                    ),
                                                                  ),
                                                                'default_avatar_source?': type(
                                                                  'string',
                                                                ).describe(
                                                                  'The avatar data source type for new users.\n\n- "G" = Hosted by Gravatar\n- "J" = Generated using Jdenticon\n\nNote that "U" is not a supported value here, since there is\nno such thing as a "default" user-uploaded avatar.\n\n**Changes**: New in Zulip 12.0 (feature level 456).\n',
                                                                ),
                                                                'default_code_block_language?':
                                                                  type('string').describe(
                                                                    'The default pygments language code to be used for code blocks in this\norganization. If an empty string, no default has been set.\n\n**Changes**: Prior to Zulip 8.0 (feature level 195), a server bug meant\nthat both `null` and an empty string could represent that no default was\nset for this realm setting in the [`POST /register`](/api/register-queue)\nresponse. The documentation for both that endpoint and this event\nincorrectly stated that the only representation for no default language\nwas `null`. This event in fact uses the empty string to indicate that no\ndefault has been set in all server versions.\n',
                                                                  ),
                                                                'default_language?': type(
                                                                  'string',
                                                                ).describe(
                                                                  'The default language for the organization.\n',
                                                                ),
                                                                'description?': type(
                                                                  'string',
                                                                ).describe(
                                                                  'The description of the organization, used on login and registration pages.\n',
                                                                ),
                                                                'digest_emails_enabled?': type(
                                                                  'boolean',
                                                                ).describe(
                                                                  'Whether the organization has enabled [weekly digest emails](/help/digest-emails).\n',
                                                                ),
                                                                'digest_weekday?': type(
                                                                  'number.integer',
                                                                ).describe(
                                                                  'The day of the week when the organization will send\nits weekly digest email to inactive users.\n',
                                                                ),
                                                                'direct_message_initiator_group?':
                                                                  type(
                                                                    type('unknown').describe(
                                                                      'A [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to start a new direct message conversation\ninvolving other non-bot users. Users who are outside this group and attempt\nto send the first direct message to a given collection of recipient users\nwill receive an error, unless all other recipients are bots or the sender.\n\n**Changes**: New in Zulip 9.0 (feature level 270).\n\nPreviously, access to send direct messages was controlled by the\n`private_message_policy` realm setting, which supported values of\n1 (enabled) and 2 (disabled).\n',
                                                                    ),
                                                                  ).and(GroupSettingValueSchema),
                                                                'direct_message_permission_group?':
                                                                  type(
                                                                    type('unknown').describe(
                                                                      'A [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to fully use direct messages. Users outside\nthis group can only send direct messages to conversations where all the\nrecipients are in this group, are bots, or are the sender, ensuring that\nevery direct message conversation will be visible to at least one user in\nthis group.\n\n**Changes**: New in Zulip 9.0 (feature level 270).\n\nPreviously, access to send direct messages was controlled by the\n`private_message_policy` realm setting, which supported values of\n1 (enabled) and 2 (disabled).\n',
                                                                    ),
                                                                  ).and(GroupSettingValueSchema),
                                                                'disallow_disposable_email_addresses?':
                                                                  type('boolean').describe(
                                                                    'Whether the organization disallows disposable email\naddresses.\n',
                                                                  ),
                                                                'email_changes_disabled?': type(
                                                                  'boolean',
                                                                ).describe(
                                                                  'Whether users are allowed to change their own email address in this\norganization. This is typically disabled for organizations that\nsynchronize accounts from LDAP or a similar corporate database.\n',
                                                                ),
                                                                'enable_read_receipts?': type(
                                                                  'boolean',
                                                                ).describe(
                                                                  "Whether read receipts is enabled in the organization or not.\n\nIf disabled, read receipt data will be unavailable to clients, regardless\nof individual users' personal read receipt settings. See also the\n`send_read_receipts` setting within `realm_user_settings_defaults`.\n\n**Changes**: New in Zulip 6.0 (feature level 137).\n",
                                                                ),
                                                                'emails_restricted_to_domains?':
                                                                  type('boolean').describe(
                                                                    'Whether [new users joining](/help/restrict-account-creation#configuring-email-domain-restrictions)\nthis organization are required to have an email\naddress in one of the `realm_domains` configured for the organization.\n',
                                                                  ),
                                                                'enable_guest_user_dm_warning?':
                                                                  type('boolean').describe(
                                                                    'Whether clients should show a warning when a user is composing\na DM to a guest user in this organization.\n\n**Changes**: New in Zulip 10.0 (feature level 348).\n',
                                                                  ),
                                                                'enable_guest_user_indicator?':
                                                                  type('boolean').describe(
                                                                    'Whether clients should display "(guest)" after the names of\nguest users to prominently highlight their status.\n\n**Changes**: New in Zulip 8.0 (feature level 216).\n',
                                                                  ),
                                                                'enable_spectator_access?': type(
                                                                  'boolean',
                                                                ).describe(
                                                                  'Whether web-public channels are enabled in this organization.\n\nCan only be enabled if the `WEB_PUBLIC_STREAMS_ENABLED`\n[server setting][server-settings] is enabled on the Zulip\nserver. See also the `can_create_web_public_channel_group`\nrealm setting.\n\n[server-settings]: https://zulip.readthedocs.io/en/stable/production/settings.html\n\n**Changes**: New in Zulip 5.0 (feature level 109).\n',
                                                                ),
                                                                'gif_rating_policy?': type(
                                                                  'number.integer',
                                                                ).describe(
                                                                  'Maximum rating of the GIFs that will be retrieved by the\nGIPHY and Tenor integrations in this organization.\n\n**Changes**: Before Zulip 12.0 (feature level 453),\nthis was called `giphy_rating`.\n\nBefore Zulip 12.0 (feature level 442), this was only used\nfor the Giphy integration.\n\nNew in Zulip 4.0 (feature level 55).\n',
                                                                ),
                                                                'icon_source?': type(
                                                                  'string',
                                                                ).describe(
                                                                  'String indicating whether the organization\'s\n[profile icon](/help/create-your-organization-profile) was uploaded\nby a user or is the default. Useful for UI allowing editing the organization\'s icon.\n\n- "G" means generated by Gravatar (the default).\n- "U" means uploaded by an organization administrator.\n',
                                                                ),
                                                                'icon_url?': type(
                                                                  'string',
                                                                ).describe(
                                                                  "The URL of the organization's [profile icon](/help/create-your-organization-profile).\n",
                                                                ),
                                                                'media_preview_size?': type(
                                                                  '100 | 150 | 200',
                                                                ).describe(
                                                                  "The organization's policy for the size of image and video\nthumbnails in messages, expressed as a percentage of the\ndefault height. Currently, only certain values are permitted.\n\n- `100`: 100% height (the default).\n- `150`: 150% height.\n- `200`: 200% height.\n\n**Changes**: New in Zulip 12.0 (feature level 469).\n",
                                                                ),
                                                                'inline_image_preview?': type(
                                                                  'boolean',
                                                                ).describe(
                                                                  'Whether this organization has been configured to enable\n[previews of linked images](/help/image-video-and-website-previews).\n',
                                                                ),
                                                                'inline_url_embed_preview?': type(
                                                                  'boolean',
                                                                ).describe(
                                                                  'Whether this organization has been configured to enable\n[previews of linked websites](/help/image-video-and-website-previews).\n',
                                                                ),
                                                                'invite_required?': type(
                                                                  'boolean',
                                                                ).describe(
                                                                  'Whether an invitation is required to join this organization.\n',
                                                                ),
                                                                'jitsi_server_url?': type(
                                                                  'string | null',
                                                                ).describe(
                                                                  "The URL of the custom Jitsi Meet server configured in this organization's\nsettings.\n\n`null`, the default, means that the organization is using the server-level\nconfiguration, `server_jitsi_server_url`.\n\n**Changes**: New in Zulip 8.0 (feature level 212). Previously, this was only\navailable as a server-level configuration, and required a server restart to\nchange.\n",
                                                                ),
                                                                'logo_source?': type(
                                                                  'string',
                                                                ).describe(
                                                                  'String indicating whether the organization\'s\n[profile wide logo](/help/create-your-organization-profile) was uploaded\nby a user or is the default. Useful for UI allowing editing the\norganization\'s wide logo.\n\n- "D" means the logo is the default Zulip logo.\n- "U" means uploaded by an organization administrator.\n',
                                                                ),
                                                                'logo_url?': type(
                                                                  'string',
                                                                ).describe(
                                                                  "The URL of the organization's wide logo configured in the\n[organization profile](/help/create-your-organization-profile).\n",
                                                                ),
                                                                'topics_policy?': type(
                                                                  "'allow_empty_topic' | 'disable_empty_topic'",
                                                                ).describe(
                                                                  'The organization\'s default policy for sending channel messages to the\n[empty "general chat" topic](/help/general-chat-topic).\n\n- `"allow_empty_topic"`: Channel messages can be sent to the empty topic.\n- `"disable_empty_topic"`: Channel messages cannot be sent to the empty topic.\n\n**Changes**: New in Zulip 11.0 (feature level 392). Previously, this was\ncontrolled by the boolean realm `mandatory_topics` setting, which is now\ndeprecated.\n',
                                                                ),
                                                                'mandatory_topics?': type(
                                                                  'boolean',
                                                                ).describe(
                                                                  'Whether [topics are required](/help/require-topics) for messages in this\norganization.\n\n**Changes**: Deprecated in Zulip 11.0 (feature level 392). This is now\ncontrolled by the realm `topics_policy` setting.\n',
                                                                ),
                                                                'max_file_upload_size_mib?': type(
                                                                  'number.integer',
                                                                ).describe(
                                                                  'The new maximum file size that can be uploaded to this Zulip organization.\n\n**Changes**: New in Zulip 10.0 (feature level 306). Previously, this field of\nthe core state did not support being updated via the events system, as it was\ntypically hardcoded for a given Zulip installation.\n',
                                                                ),
                                                                'message_content_allowed_in_email_notifications?':
                                                                  type('boolean').describe(
                                                                    'Whether notification emails in this organization are allowed to\ncontain Zulip the message content, or simply indicate that a new\nmessage was sent.\n',
                                                                  ),
                                                                'message_content_delete_limit_seconds?':
                                                                  type(
                                                                    'number.integer | null',
                                                                  ).describe(
                                                                    "Messages sent more than this many seconds ago cannot be deleted\nwith this organization's\n[message deletion policy](/help/restrict-message-editing-and-deletion).\n\nWill not be 0. A `null` value means no limit: messages can be deleted\nregardless of how long ago they were sent.\n\n**Changes**: No limit was represented using the\nspecial value `0` before Zulip 5.0 (feature level 100).\n",
                                                                  ),
                                                                'message_content_edit_limit_seconds?':
                                                                  type(
                                                                    'number.integer | null',
                                                                  ).describe(
                                                                    "Messages sent more than this many seconds ago cannot be edited\nwith this organization's\n[message edit policy](/help/restrict-message-editing-and-deletion).\n\nWill not be `0`. A `null` value means no limit, so messages can be edited\nregardless of how long ago they were sent.\n\nSee [`PATCH /messages/{message_id}`](/api/update-message) for details and\nhistory of how message editing permissions work.\n\n**Changes**: Before Zulip 6.0 (feature level 138), no limit was\nrepresented using the special value `0`.\n",
                                                                  ),
                                                                'message_edit_history_visibility_policy?':
                                                                  type('string').describe(
                                                                    'Which type of message edit history is configured to allow users to\naccess [message edit history](/help/view-a-messages-edit-history).\n\n- "all" = All edit history is visible.\n- "moves" = Only moves are visible.\n- "none" = No edit history is visible.\n\n**Changes**: New in Zulip 10.0 (feature level 358), replacing the previous\n`allow_edit_history` boolean setting; `true` corresponds to `all`,\nand `false` to `none`.\n',
                                                                  ),
                                                                'moderation_request_channel_id?':
                                                                  type('number.integer').describe(
                                                                    'The ID of the private channel to which messages flagged by users for\nmoderation are sent. Moderators can use this channel to review and\nact on reported content.\n\nWill be `-1` if moderation requests are disabled.\n\nClients should check whether moderation requests are disabled to\ndetermine whether to present a "report message" feature in their UI\nwithin a given organization.\n\n**Changes**: New in Zulip 10.0 (feature level 331). Previously,\nno "report message" features existed in Zulip.\n',
                                                                  ),
                                                                'move_messages_within_stream_limit_seconds?':
                                                                  type(
                                                                    'number.integer | null',
                                                                  ).describe(
                                                                    "Messages sent more than this many seconds ago cannot be moved within a\nchannel to another topic by users who have permission to do so based on this\norganization's [topic edit policy](/help/restrict-moving-messages). This\nsetting does not affect moderators and administrators.\n\nWill not be `0`. A `null` value means no limit, so message topics can be\nedited regardless of how long ago they were sent.\n\nSee [`PATCH /messages/{message_id}`](/api/update-message) for details and\nhistory of how message editing permissions work.\n\n**Changes**: New in Zulip 7.0 (feature level 162). Previously, this time\nlimit was always 72 hours for users who were not administrators or\nmoderators.\n",
                                                                  ),
                                                                'move_messages_between_streams_limit_seconds?':
                                                                  type(
                                                                    'number.integer | null',
                                                                  ).describe(
                                                                    "Messages sent more than this many seconds ago cannot be moved between\nchannels by users who have permission to do so based on this organization's\n[message move policy](/help/restrict-moving-messages). This setting does\nnot affect moderators and administrators.\n\nWill not be `0`. A `null` value means no limit, so messages can be moved\nregardless of how long ago they were sent.\n\nSee [`PATCH /messages/{message_id}`](/api/update-message) for details and\nhistory of how message editing permissions work.\n\n**Changes**: New in Zulip 7.0 (feature level 162). Previously, there was\nno time limit for moving messages between channels for users with permission\nto do so.\n",
                                                                  ),
                                                                'name?': type('string').describe(
                                                                  'The name of the organization, used in login pages etc.\n',
                                                                ),
                                                                'name_changes_disabled?': type(
                                                                  'boolean',
                                                                ).describe(
                                                                  'Indicates whether users are\n[allowed to change](/help/restrict-name-and-email-changes) their name\nvia the Zulip UI in this organization. Typically disabled\nin organizations syncing this type of account information from\nan external user database like LDAP.\n',
                                                                ),
                                                                'night_logo_source?': type(
                                                                  'string',
                                                                ).describe(
                                                                  'String indicating whether the organization\'s dark theme\n[profile wide logo](/help/create-your-organization-profile) was uploaded\nby a user or is the default. Useful for UI allowing editing the\norganization\'s wide logo.\n\n- "D" means the logo is the default Zulip logo.\n- "U" means uploaded by an organization administrator.\n',
                                                                ),
                                                                'night_logo_url?': type(
                                                                  'string',
                                                                ).describe(
                                                                  "The URL of the organization's dark theme wide-format logo configured in the\n[organization profile](/help/create-your-organization-profile).\n",
                                                                ),
                                                                'new_stream_announcements_stream_id?':
                                                                  type('number.integer').describe(
                                                                    'The ID of the channel to which automated messages announcing the\n[creation of new channels][new-channel-announce] are sent.\n\nWill be `-1` if such automated messages are disabled.\n\nSince these automated messages are sent by the server, this field is\nprimarily relevant to clients containing UI for changing it.\n\n[new-channel-announce]: /help/configure-automated-notices#new-channel-announcements\n\n**Changes**: In Zulip 9.0 (feature level 241), renamed `notifications_stream_id`\nto `new_stream_announcements_stream_id`.\n',
                                                                  ),
                                                                'org_type?': type(
                                                                  'number.integer',
                                                                ).describe(
                                                                  'The [organization type](/help/organization-type)\nfor the realm.\n\n- 0 = Unspecified\n- 10 = Business\n- 20 = Open-source project\n- 30 = Education (non-profit)\n- 35 = Education (for-profit)\n- 40 = Research\n- 50 = Event or conference\n- 60 = Non-profit (registered)\n- 70 = Government\n- 80 = Political group\n- 90 = Community\n- 100 = Personal\n- 1000 = Other\n\n**Changes**: New in Zulip 6.0 (feature level 128).\n',
                                                                ),
                                                                'plan_type?': type(
                                                                  'number.integer',
                                                                ).describe(
                                                                  'The plan type of the organization.\n\n- 1 = Self-hosted organization (SELF_HOSTED)\n- 2 = Zulip Cloud free plan (LIMITED)\n- 3 = Zulip Cloud Standard plan (STANDARD)\n- 4 = Zulip Cloud Standard plan, sponsored for free (STANDARD_FREE)\n',
                                                                ),
                                                                'presence_disabled?': type(
                                                                  'boolean',
                                                                ).describe(
                                                                  'Whether online presence of other users is shown in this\norganization.\n',
                                                                ),
                                                                'push_notifications_enabled?': type(
                                                                  'boolean',
                                                                ).describe(
                                                                  'Whether push notifications are enabled for this organization. Typically\n`true` for Zulip Cloud and self-hosted realms that have a valid\nregistration for the [Mobile push notifications\nservice](https://zulip.readthedocs.io/en/latest/production/mobile-push-notifications.html),\nand `false` for self-hosted servers that do not.\n\n**Changes**: New in Zulip 8.0 (feature level 231).\nPreviously, this value was never updated via events.\n',
                                                                ),
                                                                'push_notifications_enabled_end_timestamp?':
                                                                  type(
                                                                    'number.integer | null',
                                                                  ).describe(
                                                                    "If the server expects the realm's push notifications access to end at a\ndefinite time in the future, the time at which this is expected to happen.\nMobile clients should use this field to display warnings to users when the\nindicated timestamp is near.\n\n**Changes**: New in Zulip 8.0 (feature level 231).\n",
                                                                  ),
                                                                'rendered_description?': type(
                                                                  'string',
                                                                ).describe(
                                                                  "Note: Only present if the changed property was `description`.\n\nThe organization description rendered as HTML, intended to\nbe used when displaying the organization description in a UI.\n\nOne should use the standard Zulip rendered_markdown CSS when\ndisplaying this content so that emoji, LaTeX, and other syntax\nwork correctly. And any client-side security logic for\nuser-generated message content should be applied when displaying\nthis HTML as though it were the body of a Zulip message.\n\n**Changes**: New in Zulip 12.0 (feature level 464). Previously\nin feature levels 462-463, an `update` event had been sent\nwhen updating the realm's `description`.\n",
                                                                ),
                                                                'require_e2ee_push_notifications?':
                                                                  type('boolean').describe(
                                                                    'Whether this realm is configured to disallow sending mobile\npush notifications through the legacy mobile push\nnotifications APIs. The new API uses end-to-end encryption\nto protect message content and metadata from being\naccessible to the push bouncer service, APNs, and FCM.\nClients that support the new E2EE API will use it\nautomatically regardless of this setting.\n\nIf `true`, legacy mobile push notifications will not be\nsent. Only updated version of clients (which support E2EE\npush notifications) will receive push notifications.\n\n**Changes**: In Zulip 12.1 (feature levels 500-501, and 504+), this\nsetting now completely disables legacy push notifications\nrather than sending them with redacted content.\n\nNew in Zulip 11.0 (feature level 409). Previously,\nthis behavior was available only via the\n`PUSH_NOTIFICATION_REDACT_CONTENT` global server setting.\n',
                                                                  ),
                                                                'require_unique_names?': type(
                                                                  'boolean',
                                                                ).describe(
                                                                  'Indicates whether the organization is configured to require users to have\nunique full names. If true, the server will reject attempts to create a\nnew user, or change the name of an existing user, where doing so would\nlead to two users whose names are identical modulo case and unicode\nnormalization.\n\n**Changes**: New in Zulip 9.0 (feature level 246). Previously, the Zulip\nserver could not be configured to enforce unique names.\n',
                                                                ),
                                                                'send_channel_events_messages?':
                                                                  type('boolean').describe(
                                                                    'Indicates whether channel event messages are sent in this organization.\n\n**Changes**: New in Zulip 12.0 (feature level 434). Previously,\nchannel events were sent unconditionally.\n',
                                                                  ),
                                                                'send_welcome_emails?': type(
                                                                  'boolean',
                                                                ).describe(
                                                                  'Whether or not this organization is configured to send the standard Zulip\n[welcome emails](/help/disable-welcome-emails) to new users joining the organization.\n',
                                                                ),
                                                                'signup_announcements_stream_id?':
                                                                  type('number.integer').describe(
                                                                    'The ID of the channel to which automated messages announcing\nthat [new users have joined the organization][new-user-announce] are sent.\n\nWill be `-1` if such automated messages are disabled.\n\nSince these automated messages are sent by the server, this field is\nprimarily relevant to clients containing UI for changing it.\n\n[new-user-announce]: /help/configure-automated-notices#new-user-announcements\n\n**Changes**: In Zulip 9.0 (feature level 241), renamed\n`signup_notifications_stream_id` to `signup_announcements_stream_id`.\n',
                                                                  ),
                                                                'upload_quota_mib?': type(
                                                                  'number.integer | null',
                                                                ).describe(
                                                                  'The new upload quota for the Zulip organization.\n\nIf `null`, there is no limit.\n\n**Changes**: New in Zulip 10.0 (feature level 306). Previously,\nthis was present changed via an `upload_quota` field in `extra_data` property\nof [realm/update](#realm-update) event format for `plan_type` events.\n',
                                                                ),
                                                                'video_chat_provider?': type(
                                                                  'number.integer',
                                                                ).describe(
                                                                  'The configured [video call provider](/help/configure-call-provider) for the\norganization.\n\n- 0 = None\n- 1 = Jitsi Meet\n- 3 = Zoom (User OAuth integration)\n- 4 = BigBlueButton\n- 5 = Zoom (Server to Server OAuth integration)\n- 6 = Constructor Groups\n- 7 = Nextcloud Talk\n- 8 = Webex (User OAuth integration)\n- 9 = Google Meet (User OAuth integration)\n\nNote that only one of the [Zoom integrations][zoom-video-calls] can\nbe configured on a Zulip server.\n\nOnly the configured video call provider will successfully create calls\neven if other [call integrations][video-calls-production] are configured\non the server.\n\n**Changes**: In Zulip 13.0 (feature level 514),\nadded the Google Meet option.\n\nIn Zulip 12.0 (feature level 493),\nadded the Webex OAuth option.\n\nIn Zulip 12.0 (feature level 465), added the\nNextcloud Talk option.\n\nIn Zulip 12.0 (feature level 460), added the\nConstructor Groups option.\n\nIn Zulip 10.0 (feature level 353), added the Zoom Server\nto Server OAuth option.\n\nIn Zulip 3.0 (feature level 1), added the None option\nto disable video call UI.\n\n[zoom-video-calls]: https://zulip.readthedocs.io/en/latest/production/video-calls.html#zoom\n[video-calls-production]: https://zulip.readthedocs.io/en/latest/production/video-calls.html\n',
                                                                ),
                                                                'waiting_period_threshold?': type(
                                                                  'number.integer',
                                                                ).describe(
                                                                  'Members whose accounts have been created at least this many days ago\nwill be treated as [full members][calc-full-member]\nfor the purpose of settings that restrict access to new members.\n\n[calc-full-member]: /api/roles-and-permissions#determining-if-a-user-is-a-full-member\n',
                                                                ),
                                                                'want_advertise_in_communities_directory?':
                                                                  type('boolean').describe(
                                                                    'Whether the organization has given permission to be advertised in the\nZulip [communities directory](/help/communities-directory).\n\n**Changes**: New in Zulip 6.0 (feature level 129).\n',
                                                                  ),
                                                                'welcome_message_custom_text?':
                                                                  type('string').describe(
                                                                    "This organization's configured custom message for Welcome Bot\nto send to new user accounts, in Zulip Markdown format.\n\nMaximum length is 8000 Unicode code points.\n\n**Changes**: New in Zulip 11.0 (feature level 416).\n",
                                                                  ),
                                                                'workplace_users_group?': type(
                                                                  type('unknown').describe(
                                                                    'A [group-setting value](/api/group-setting-values) defining the set of\nusers who will be considered as workplace users for billing.\n\n**Changes**: New in Zulip 12.0 (feature level 477).\n',
                                                                  ),
                                                                ).and(GroupSettingValueSchema),
                                                                'zulip_update_announcements_stream_id?':
                                                                  type('number.integer').describe(
                                                                    'The ID of the channel to which automated messages announcing\nnew features or other end-user updates about the Zulip software are sent.\n\nWill be `-1` if such automated messages are disabled.\n\nSince these automated messages are sent by the server, this field is\nprimarily relevant to clients containing UI for changing it.\n\n**Changes**: New in Zulip 9.0 (feature level 242).\n',
                                                                  ),
                                                                '+': 'reject',
                                                              }).describe(
                                                                'An object containing the properties that have changed.\n\n**Changes**: In Zulip 10.0 (feature level 316), `edit_topic_policy`\nproperty was removed and replaced by `can_move_messages_between_topics_group`\nrealm setting.\n\nIn Zulip 7.0 (feature level 183), the\n`community_topic_editing_limit_seconds` property was removed.\nIt was documented as potentially returned as a changed property\nin this event, but in fact it was only ever returned in the\n[`POST /register`](/api/register-queue) response.\n\nBefore Zulip 6.0 (feature level 150), on changing any of\n`allow_message_editing`, `message_content_edit_limit_seconds`, or\n`edit_topic_policy` settings, this object included all the three settings\nirrespective of which of these settings were changed. Now, a separate event\nis sent for each changed setting.\n',
                                                              ),
                                                              '+': 'reject',
                                                            }).describe(
                                                              "The more general of two event types that may be used when\nsending an event to all users in a Zulip organization when\nthe configuration of the organization (realm) has changed.\n\nUnlike the simpler [realm/update](#realm-update) event format, this\nevent type supports multiple properties being changed in a\nsingle event.\n\nThis event is also sent when deactivating or reactivating a user\nfor settings set to anonymous user groups which the user is direct\nmember of. When deactivating the user, event is only sent to users\nwho cannot access the deactivated user.\n\n**Changes**: Starting with Zulip 10.0 (feature level 303), this\nevent can also be sent when deactivating or reactivating a user.\n\nIn Zulip 7.0 (feature level 163), the realm setting\n`email_address_visibility` was removed. It was replaced by a [user\nsetting](/api/update-settings#parameter-email_address_visibility) with\na [realm user default][user-defaults], with the encoding of different\nvalues preserved. Clients can support all versions by supporting the\ncurrent API and treating every user as having the realm's\n`email_address_visibility` value.\n\n[user-defaults]: /api/update-realm-user-settings-defaults#parameter-email_address_visibility\n",
                                                            ),
                                                          ),
                                                        ).or(
                                                          type({
                                                            'id?': EventIdSchemaSchema,
                                                            'type?': type(
                                                              EventTypeSchemaSchema,
                                                            ).and("'realm_user_settings_defaults'"),
                                                            'op?': "'update'",
                                                            'property?': type('string').describe(
                                                              'The name of the property that was changed.\n',
                                                            ),
                                                            'value?': type(
                                                              'boolean | number.integer | string',
                                                            ).describe(
                                                              'The new value of the property.\n',
                                                            ),
                                                            '+': 'reject',
                                                          }).describe(
                                                            'Event sent to all users in a Zulip organization when the\n[default settings for new users][new-user-defaults]\nof the organization (realm) have changed.\n\n[new-user-defaults]: /help/configure-default-new-user-settings\n\nSee [PATCH /realm/user_settings_defaults](/api/update-realm-user-settings-defaults)\nfor details on possible properties.\n\n**Changes**: New in Zulip 5.0 (feature level 95).\n',
                                                          ),
                                                        ),
                                                      ).or(
                                                        type({
                                                          'id?': EventIdSchemaSchema,
                                                          'type?':
                                                            type(EventTypeSchemaSchema).and(
                                                              "'drafts'",
                                                            ),
                                                          'op?': "'add'",
                                                          'drafts?': type(DraftSchema)
                                                            .array()
                                                            .describe(
                                                              'An array containing objects for the newly created drafts.\n',
                                                            ),
                                                          '+': 'reject',
                                                        }).describe(
                                                          'Event containing details of newly created drafts.\n',
                                                        ),
                                                      ),
                                                    ).or(
                                                      type({
                                                        'id?': EventIdSchemaSchema,
                                                        'type?':
                                                          type(EventTypeSchemaSchema).and(
                                                            "'drafts'",
                                                          ),
                                                        'op?': "'update'",
                                                        'draft?': DraftSchema,
                                                        '+': 'reject',
                                                      }).describe(
                                                        'Event containing details for an edited draft.\n',
                                                      ),
                                                    ),
                                                  ).or(
                                                    type({
                                                      'id?': EventIdSchemaSchema,
                                                      'type?':
                                                        type(EventTypeSchemaSchema).and("'drafts'"),
                                                      'op?': "'remove'",
                                                      'draft_id?': type('number.integer').describe(
                                                        'The ID of the draft that was just deleted.\n',
                                                      ),
                                                      '+': 'reject',
                                                    }).describe(
                                                      'Event containing the ID of a deleted draft.\n',
                                                    ),
                                                  ),
                                                ).or(
                                                  type({
                                                    'id?': EventIdSchemaSchema,
                                                    'type?':
                                                      type(EventTypeSchemaSchema).and(
                                                        "'navigation_view'",
                                                      ),
                                                    'op?': "'add'",
                                                    'navigation_view?': NavigationViewSchema,
                                                    '+': 'reject',
                                                  }).describe(
                                                    'Event containing details of a newly configured navigation view.\n\n**Changes**: New in Zulip 11.0 (feature level 390).\n',
                                                  ),
                                                ),
                                              ).or(
                                                type({
                                                  'id?': EventIdSchemaSchema,
                                                  'type?':
                                                    type(EventTypeSchemaSchema).and(
                                                      "'navigation_view'",
                                                    ),
                                                  'op?': "'update'",
                                                  'fragment?': type('string').describe(
                                                    'The unique URL hash of the navigation view being updated.\n',
                                                  ),
                                                  'data?': type({
                                                    'name?': type('string | null').describe(
                                                      'The user-facing name for custom navigation views. Omit this field for built-in views.\n',
                                                    ),
                                                    'is_pinned?': type('boolean | null').describe(
                                                      'Determines whether the view is pinned (true) or hidden in the menu (false).\n',
                                                    ),
                                                    '+': 'reject',
                                                  }).describe(
                                                    'A dictionary containing the updated properties of the navigation view.\n',
                                                  ),
                                                  '+': 'reject',
                                                }).describe(
                                                  'Event containing details of an update to an existing navigation view.\n\n**Changes**: New in Zulip 11.0 (feature level 390).\n',
                                                ),
                                              ),
                                            ).or(
                                              type({
                                                'id?': EventIdSchemaSchema,
                                                'type?':
                                                  type(EventTypeSchemaSchema).and(
                                                    "'navigation_view'",
                                                  ),
                                                'op?': "'remove'",
                                                'fragment?': type('string').describe(
                                                  'The unique URL hash of the navigation view that was just deleted.\n',
                                                ),
                                                '+': 'reject',
                                              }).describe(
                                                'Event containing the fragment of a deleted navigation view.\n\n**Changes**: New in Zulip 11.0 (feature level 390).\n',
                                              ),
                                            ),
                                          ).or(
                                            type({
                                              'id?': EventIdSchemaSchema,
                                              'type?':
                                                type(EventTypeSchemaSchema).and("'saved_snippets'"),
                                              'op?': "'add'",
                                              'saved_snippet?': SavedSnippetSchema,
                                              '+': 'reject',
                                            }).describe(
                                              'Event containing details of a newly created saved snippet.\n\n**Changes**: New in Zulip 10.0 (feature level 297).\n',
                                            ),
                                          ),
                                        ).or(
                                          type({
                                            'id?': EventIdSchemaSchema,
                                            'type?':
                                              type(EventTypeSchemaSchema).and("'saved_snippets'"),
                                            'op?': "'update'",
                                            'saved_snippet?': SavedSnippetSchema,
                                            '+': 'reject',
                                          }).describe(
                                            'Event containing details of the edited saved snippet.\n\nClients should update the existing saved snippet with the\nID provided in the `saved_snippet` object.\n\n**Changes**: New in Zulip 10.0 (feature level 368).\n',
                                          ),
                                        ),
                                      ).or(
                                        type({
                                          'id?': EventIdSchemaSchema,
                                          'type?':
                                            type(EventTypeSchemaSchema).and("'saved_snippets'"),
                                          'op?': "'remove'",
                                          'saved_snippet_id?': type('number.integer').describe(
                                            'The ID of the saved snippet that was just deleted.\n\n**Changes**: New in Zulip 10.0 (feature level 297).\n',
                                          ),
                                          '+': 'reject',
                                        }).describe(
                                          'Event containing the ID of a deleted saved snippet.\n\n**Changes**: New in Zulip 10.0 (feature level 297).\n',
                                        ),
                                      ),
                                    ).or(
                                      type({
                                        'id?': EventIdSchemaSchema,
                                        'type?': type(EventTypeSchemaSchema).and("'reminders'"),
                                        'op?': "'add'",
                                        'reminders?': type(ReminderSchema)
                                          .array()
                                          .describe(
                                            'An array of objects containing details of the newly created\nreminders.\n',
                                          ),
                                        '+': 'reject',
                                      }).describe(
                                        "Event sent to a user's clients when a reminder is scheduled.\n\n**Changes**: New in Zulip 11.0 (feature level 399).\n",
                                      ),
                                    ),
                                  ).or(
                                    type({
                                      'id?': EventIdSchemaSchema,
                                      'type?': type(EventTypeSchemaSchema).and("'reminders'"),
                                      'op?': "'remove'",
                                      'reminder_id?': type('number.integer').describe(
                                        'The ID of the reminder that was deleted.\n',
                                      ),
                                      '+': 'reject',
                                    }).describe(
                                      "Event sent to a user's clients when a reminder\nis deleted.\n\n**Changes**: New in Zulip 11.0 (feature level 399).\n",
                                    ),
                                  ),
                                ).or(
                                  type({
                                    'id?': EventIdSchemaSchema,
                                    'type?':
                                      type(EventTypeSchemaSchema).and("'scheduled_messages'"),
                                    'op?': "'add'",
                                    'scheduled_messages?': type(ScheduledMessageSchema)
                                      .array()
                                      .describe(
                                        'An array of objects containing details of the newly created\nscheduled messages.\n',
                                      ),
                                    '+': 'reject',
                                  }).describe(
                                    "Event sent to a user's clients when scheduled messages\nare created.\n\n**Changes**: New in Zulip 7.0 (feature level 179).\n",
                                  ),
                                ),
                              ).or(
                                type({
                                  'id?': EventIdSchemaSchema,
                                  'type?': type(EventTypeSchemaSchema).and("'scheduled_messages'"),
                                  'op?': "'update'",
                                  'scheduled_message?': ScheduledMessageSchema,
                                  '+': 'reject',
                                }).describe(
                                  "Event sent to a user's clients when a scheduled message\nis edited.\n\n**Changes**: New in Zulip 7.0 (feature level 179).\n",
                                ),
                              ),
                            ).or(
                              type({
                                'id?': EventIdSchemaSchema,
                                'type?': type(EventTypeSchemaSchema).and("'scheduled_messages'"),
                                'op?': "'remove'",
                                'scheduled_message_id?': type('number.integer').describe(
                                  'The ID of the scheduled message that was deleted.\n',
                                ),
                                '+': 'reject',
                              }).describe(
                                "Event sent to a user's clients when a scheduled message\nis deleted.\n\n**Changes**: New in Zulip 7.0 (feature level 179).\n",
                              ),
                            ),
                          ).or(
                            type({
                              'id?': EventIdSchemaSchema,
                              'type?': type(EventTypeSchemaSchema).and("'channel_folder'"),
                              'op?': "'add'",
                              'channel_folder?': ChannelFolderSchema,
                              '+': 'reject',
                            }).describe(
                              'Event sent to users in an organization when a channel folder is created.\n\n**Changes**: New in Zulip 11.0 (feature level 389).\n',
                            ),
                          ),
                        ).or(
                          type({
                            'id?': EventIdSchemaSchema,
                            'type?': type(EventTypeSchemaSchema).and("'channel_folder'"),
                            'op?': "'update'",
                            'channel_folder_id?': type('number').describe(
                              'ID of the updated channel folder.\n',
                            ),
                            'data?': type({
                              'name?': type('string').describe(
                                "The new name of the channel folder. Only present if the channel\nfolder's name changed.\n",
                              ),
                              'description?': type('string').describe(
                                "The new description of the channel folder. Only present if the\ndescription changed.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n",
                              ),
                              'rendered_description?': type('string').describe(
                                'The new rendered description of the channel folder. Only present\nif the description changed.\n',
                              ),
                              'is_archived?': type('boolean').describe(
                                'Whether the channel folder is archived or not. Only present if\nthe channel folder is archived or unarchived.\n',
                              ),
                              '+': 'reject',
                            }).describe(
                              'Dictionary containing the changed details of the channel folder.\n',
                            ),
                            '+': 'reject',
                          }).describe(
                            'Event sent to users in an organization when a channel folder is updated.\n\n**Changes**: New in Zulip 11.0 (feature level 389).\n',
                          ),
                        ),
                      ).or(
                        type({
                          'id?': EventIdSchemaSchema,
                          'type?': type(EventTypeSchemaSchema).and("'channel_folder'"),
                          'op?': "'reorder'",
                          'order?': type('number.integer[]').describe(
                            'A list of channel folder IDs representing the new order.\n',
                          ),
                          '+': 'reject',
                        }).describe(
                          'Event sent to users in an organization when channel folders are reordered.\n\n**Changes**: New in Zulip 11.0 (feature level 418).\n',
                        ),
                      ),
                    )
                      .array()
                      .describe(
                        'An array of `event` objects (possibly zero-length if `dont_block` is\nset) with IDs newer than `last_event_id`. Event IDs are\nguaranteed to be increasing, but they are not guaranteed to be\nconsecutive.\n',
                      ),
                    'queue_id?': type('string').describe('The ID of the registered queue.\n'),
                    '+': 'reject',
                  }),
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
                type(BadEventQueueIdErrorSchema).and(
                  type('unknown').describe(
                    '#### BAD_EVENT_QUEUE_ID errors\n\nThis error occurs if the target event queue has been garbage collected.\nA compliant client will handle this error by re-initializing itself\n(e.g. a Zulip web app browser window will reload in this case).\n\nSee [the /register endpoint docs](/api/register-queue) for details on how to\nhandle these correctly.\n\nThe following is the error response in such case:\n',
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        queue_id: 'string',
        'last_event_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dont_block?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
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
                type(BadEventQueueIdErrorSchema).and(
                  type('unknown').describe(
                    'A typical JSON response for when the `queue_id` is non-existent or the\nassociated queue has already been deleted:\n',
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      type({
        queue_id: type('string').describe(
          'The ID of an event queue that was previously registered via\n`POST /api/v1/register` (see [Register a queue](/api/register-queue)).\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
