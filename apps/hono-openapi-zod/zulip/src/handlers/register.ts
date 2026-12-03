import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BasicChannelSchema,
  BasicChannelBaseSchema,
  BotSchema,
  BotConfigurationSchema,
  WebhookConfigOptionSchema,
  WebhookUrlOptionSchema,
  CustomProfileFieldSchema,
  OnboardingStepSchema,
  RealmAuthenticationMethodSchema,
  RealmEmojiSchema,
  RealmDomainSchema,
  RealmPlaygroundSchema,
  UserGroupSchema,
  GroupSettingValueSchema,
  SubscriptionSchema,
  DefaultChannelGroupSchema,
  EmailAddressVisibilitySchema,
  ModernPresenceFormatSchema,
  LegacyPresenceFormatSchema,
  UserStatusSchema,
  DraftSchema,
  NavigationViewSchema,
  SavedSnippetSchema,
  ScheduledMessageSchema,
  ReminderSchema,
  GroupPermissionSettingSchema,
  UserSchema,
  UserBaseSchema,
  ChannelFolderSchema,
  JsonSuccessBaseSchema,
} from '../components'

export const registerHandler = new Hono().post(
  '/register',
  describeRoute({
    operationId: 'register-queue',
    summary: 'Register an event queue',
    tags: ['real_time_events'],
    description:
      'This powerful endpoint can be used to register a Zulip "event queue"\n(subscribed to certain types of "events", or updates to the messages\nand other Zulip data the current user has access to), as well as to\nfetch the current state of that data.\n\n(`register` also powers the `call_on_each_event` Python API, and is\nintended primarily for complex applications for which the more convenient\n`call_on_each_event` API is insufficient).\n\nThis endpoint returns a `queue_id` and a `last_event_id`; these can be\nused in subsequent calls to the\n["events" endpoint](/api/get-events) to request events from\nthe Zulip server using long-polling.\n\nThe server will queue events for up to `idle_queue_timeout_secs`\nseconds of inactivity. After that timeout, your event queue will be\ngarbage-collected. The server will send `heartbeat` events\nevery minute, which makes it easy to implement a robust client that\ndoes not miss events unless the client loses network connectivity\nwith the Zulip server for longer than the configured timeout.\n\nOnce the server garbage-collects your event queue, the server will\n[return an error](/api/get-events#bad_event_queue_id-errors)\nwith a code of `BAD_EVENT_QUEUE_ID` if you try to fetch events from\nthe event queue. Your software will need to handle that error\ncondition by re-initializing itself (e.g. this is what triggers your\nbrowser reloading the Zulip web app when your laptop comes back online\nafter being offline for more than `idle_queue_timeout_secs` seconds).\n\nWhen prototyping with this API, we recommend first calling `register`\nwith no `event_types` parameter to see all the available data from all\nsupported event types. Before using your client in production, you\nshould set appropriate `event_types` and `fetch_event_types` filters\nso that your client only requests the data it needs. A few minutes\ndoing this often saves 90% of the total bandwidth and other resources\nconsumed by a client using this API.\n\nSee the [events system developer documentation][events-system-docs]\nif you need deeper details about how the Zulip event queue system\nworks, avoids clients needing to worry about large classes of\npotentially messy races, etc.\n\n**Changes**: New in Zulip 12.0 (feature level 481),\nthe `idle_queue_timeout` request parameter and `idle_queue_timeout_secs`\nresponse field were added to allow clients to configure\nhow long the server keeps an event queue alive during inactivity.\n\nRemoved `dense_mode` setting in Zulip 10.0 (feature level 364)\nas we now have `web_font_size_px` and `web_line_height_percent`\nsettings for more control.\n\nBefore Zulip 7.0 (feature level 183), the\n`realm_community_topic_editing_limit_seconds` property\nwas returned by the response. It was removed because it\nhad not been in use since the realm setting\n`move_messages_within_stream_limit_seconds` was introduced\nin feature level 162.\n\nIn Zulip 7.0 (feature level 163), the realm setting\n`email_address_visibility` was removed. It was replaced by a [user\nsetting](/api/update-settings#parameter-email_address_visibility) with\na [realm user default][user-defaults], with the encoding of different\nvalues preserved. Clients can support all versions by supporting the\ncurrent API and treating every user as having the realm\'s\n`email_address_visibility` value.\n\n[user-defaults]: /api/update-realm-user-settings-defaults#parameter-email_address_visibility\n[events-system-docs]: https://zulip.readthedocs.io/en/latest/subsystems/events-system.html\n',
    responses: {
      '200': {
        description: 'Success.',
        content: {
          'application/json': {
            schema: resolver(
              z.intersection(
                JsonSuccessBaseSchema,
                z
                  .strictObject({
                    result: z.any().exactOptional(),
                    msg: z.any().exactOptional(),
                    ignored_parameters_unsupported: z.any().exactOptional(),
                    queue_id: z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          'The ID of the queue that has been allocated for your client.\n\nWill be `null` only for unauthenticated access in realms that have\nenabled the [public access option](/help/public-access-option).\n',
                      })
                      .exactOptional(),
                    idle_queue_timeout_secs: z
                      .int()
                      .meta({
                        description:
                          'The effective idle queue timeout for the allocated queue,\nin seconds. This is the resolved value of the\n`idle_queue_timeout` request parameter, after applying\ndefaults and server-side limits.\n\nNot present for unauthenticated access in realms that have\nenabled the [public access option](/help/public-access-option).\n\n**Changes**: New in Zulip 12.0 (feature level 481).\n',
                      })
                      .exactOptional(),
                    last_event_id: z
                      .int()
                      .meta({
                        description:
                          'The initial value of `last_event_id` to pass to `GET /api/v1/events`.\n',
                      })
                      .exactOptional(),
                    zulip_feature_level: z
                      .int()
                      .meta({
                        description:
                          "The server's current [Zulip feature level](/api/changelog).\n\n**Changes**: As of Zulip 3.0 (feature level 3), this is always present\nin the endpoint's response. Previously, it was only present if\n`event_types` included `zulip_version`.\n\nNew in Zulip 3.0 (feature level 1).\n",
                      })
                      .exactOptional(),
                    zulip_version: z
                      .string()
                      .meta({
                        description:
                          "The server's version number. This is often a release version number,\nlike `2.1.7`. But for a server running a [version from Git][git-release],\nit will be a Git reference to the commit, like `5.0-dev-1650-gc3fd37755f`.\n\n**Changes**: As of Zulip 3.0 (feature level 3), this is always present\nin the endpoint's response. Previously, it was only present if\n`event_types` included `zulip_version`.\n\n[git-release]: https://zulip.readthedocs.io/en/latest/overview/release-lifecycle.html#git-versions\n",
                      })
                      .exactOptional(),
                    zulip_merge_base: z
                      .string()
                      .meta({
                        description:
                          'The `git merge-base` between `zulip_version` and official branches\nin the public\n[Zulip server and web app repository](https://github.com/zulip/zulip),\nin the same format as `zulip_version`. This will equal\n`zulip_version` if the server is not running a fork of the Zulip server.\n\nThis will be `""` if the server does not know its `merge-base`.\n\n**Changes**: New in Zulip 5.0 (feature level 88).\n',
                      })
                      .exactOptional(),
                    alert_words: z
                      .array(z.string())
                      .meta({
                        description:
                          'Present if `alert_words` is present in `fetch_event_types`.\n\nAn array of strings, each an [alert word](/help/dm-mention-alert-notifications#alert-words)\nthat the current user has configured.\n',
                      })
                      .exactOptional(),
                    custom_profile_fields: z
                      .array(CustomProfileFieldSchema)
                      .meta({
                        description:
                          "Present if `custom_profile_fields` is present in `fetch_event_types`.\n\nAn array of dictionaries where each dictionary contains the\ndetails of a single custom profile field that is available to users\nin this Zulip organization. This must be combined with the custom profile\nfield values on individual user objects to display users' profiles.\n",
                      })
                      .exactOptional(),
                    custom_profile_field_types: z
                      .record(
                        z.string(),
                        z
                          .strictObject({
                            id: z
                              .int()
                              .meta({ description: 'The ID of the custom profile field type.\n' })
                              .exactOptional(),
                            name: z
                              .string()
                              .meta({ description: 'The name of the custom profile field type.\n' })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              "`{FIELD_TYPE}`: Dictionary which contains the details\nof the field type with the field type as the name of the\nproperty itself. The current supported field types are as follows:\n\n- `SHORT_TEXT`\n- `PARAGRAPH`\n- `DATE` for date-based fields.\n- `DROPDOWN` for a list of options.\n- `URL` for links.\n- `EXTERNAL_ACCOUNT` for external accounts.\n- `USER` for selecting a user for the field.\n- `PRONOUNS` for a short text field with convenient typeahead for one's preferred pronouns.\n\n**Changes**: `PRONOUNS` type added in Zulip 6.0 (feature level 151).\n",
                          }),
                      )
                      .meta({
                        description:
                          'Present if `custom_profile_fields` is present in `fetch_event_types`.\n\nAn array of objects; each object describes a type of custom profile field\nthat could be configured on this Zulip server. Each custom profile type\nhas an ID and the `type` property of a custom profile field is equal\nto one of these IDs.\n\nThis attribute is only useful for clients containing UI for changing\nthe set of configured custom profile fields in a Zulip organization.\n',
                      })
                      .exactOptional(),
                    realm_date_created: z
                      .int()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nThe UNIX timestamp (UTC) for when the organization was\ncreated.\n\n**Changes**: New in Zulip 8.0 (feature level 203).\n',
                      })
                      .exactOptional(),
                    demo_organization_scheduled_deletion_date: z
                      .int()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`,\nand the realm is a demo organization.\n\nThe UNIX timestamp (UTC) when the demo organization will be\nautomatically deleted. Clients should use this to display a\nprominent warning to the user that the organization will be\ndeleted at the indicated time.\n\n**Changes**: New in Zulip 5.0 (feature level 94).\n',
                      })
                      .exactOptional(),
                    drafts: z
                      .array(DraftSchema)
                      .meta({
                        description:
                          'An array containing draft objects for the user. These drafts are being\nstored on the backend for the purpose of syncing across devices. This\narray will be empty if `enable_drafts_synchronization` is set to `false`.\n',
                      })
                      .exactOptional(),
                    onboarding_steps: z
                      .array(OnboardingStepSchema)
                      .meta({
                        description:
                          'Present if `onboarding_steps` is present in `fetch_event_types`.\n\nAn array of dictionaries, where each dictionary contains details about\na single onboarding step that should be shown to the user.\n\nWe expect that only official Zulip clients will interact with this data.\n\n**Changes**: Before Zulip 8.0 (feature level 233), this array was named\n`hotspots`. Prior to this feature level, one-time notice onboarding\nsteps were not supported, and the `type` field in these objects did not\nexist as all onboarding steps were implicitly hotspots.\n',
                      })
                      .exactOptional(),
                    navigation_tour_video_url: z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          'Present if `onboarding_steps` is present in `fetch_event_types`.\n\nURL of the navigation tour video to display to new users during\nonboarding. If `null`, the onboarding video experience is disabled.\n\n**Changes**: New in Zulip 10.0 (feature level 369).\n',
                      })
                      .exactOptional(),
                    max_message_id: z
                      .int()
                      .meta({
                        description:
                          'Present if `message` is present in `fetch_event_types`.\n\nThe highest message ID among all messages the user has received as of the\nmoment of this request.\n\n**Deprecated**: This field may be removed in future versions as it no\nlonger has a clear purpose. Clients wishing to fetch the latest messages\nshould pass `"anchor": "latest"` to `GET /messages`.\n',
                        deprecated: true,
                      })
                      .exactOptional(),
                    max_reminder_note_length: z
                      .int()
                      .meta({
                        description:
                          'The maximum allowed length for a reminder note, in Unicode code points.\n\n**Changes**: New in Zulip 11.0 (feature level 415).\n',
                      })
                      .exactOptional(),
                    max_stream_name_length: z
                      .int()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nThe maximum allowed length for a channel name, in Unicode code\npoints. Clients should use this property rather than hardcoding\nfield sizes.\n\n**Changes**: New in Zulip 4.0 (feature level 53). Previously,\nthis required `stream` in `fetch_event_types`, was called\n`stream_name_max_length`, and always had a value of 60.\n',
                      })
                      .exactOptional(),
                    max_stream_description_length: z
                      .int()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nThe maximum allowed length for a channel description, in Unicode\ncode points. Clients should use this property rather than hardcoding\nfield sizes.\n\n**Changes**: New in Zulip 4.0 (feature level 53). Previously,\nthis required `stream` in `fetch_event_types`, was called\n`stream_description_max_length`, and always had a value of 1024.\n',
                      })
                      .exactOptional(),
                    max_channel_folder_name_length: z
                      .int()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nThe maximum allowed length for a channel folder name, in Unicode\ncode points. Clients should use this property rather than hardcoding\nfield sizes.\n\n**Changes**: New in Zulip 11.0 (feature level 410). Clients should use\n60 as a fallback value on previous feature levels.\n',
                      })
                      .exactOptional(),
                    max_channel_folder_description_length: z
                      .int()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nThe maximum allowed length for a channel folder description, in\nUnicode code points. Clients should use this property rather than\nhardcoding field sizes.\n\n**Changes**: New in Zulip 11.0 (feature level 410). Clients should use\n1024 as a fallback value on previous feature levels.\n',
                      })
                      .exactOptional(),
                    max_topic_length: z
                      .int()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nThe maximum allowed length for a topic, in Unicode code points.\nClients should use this property rather than hardcoding field\nsizes.\n\n**Changes**: New in Zulip 4.0 (feature level 53). Previously,\nthis property always had a value of 60.\n',
                      })
                      .exactOptional(),
                    max_message_length: z
                      .int()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nThe maximum allowed length for a message, in Unicode code points.\nClients should use this property rather than hardcoding field\nsizes.\n\n**Changes**: New in Zulip 4.0 (feature level 53). Previously,\nthis property always had a value of 10000.\n',
                      })
                      .exactOptional(),
                    server_min_deactivated_realm_deletion_days: z
                      .int()
                      .nullable()
                      .meta({
                        description:
                          "Present if `realm` is present in `fetch_event_types`.\n\nThe minimum permitted number of days before full data deletion\n(users, channels, messages, etc.) of a deactivated organization.\nIf `null`, then a deactivated organization's data can be\ndeleted immediately.\n\n**Changes**: New in Zulip 10.0 (feature level 332)\n",
                      })
                      .exactOptional(),
                    server_max_deactivated_realm_deletion_days: z
                      .int()
                      .nullable()
                      .meta({
                        description:
                          "Present if `realm` is present in `fetch_event_types`.\n\nThe maximum permitted number of days before full data deletion\n(users, channels, messages, etc.) of a deactivated organization.\nIf `null`, then a deactivated organization's data can be\nretained indefinitely.\n\n**Changes**: New in Zulip 10.0 (feature level 332).\n",
                      })
                      .exactOptional(),
                    server_presence_ping_interval_seconds: z
                      .int()
                      .meta({
                        description:
                          "Present if `realm` is present in `fetch_event_types`.\n\nFor clients implementing the [presence](/api/get-presence) system,\nthe time interval the client should use for sending presence requests\nto the server (and thus receive presence updates from the server).\n\nIt is important for presence implementations to use both this and\n`server_presence_offline_threshold_seconds` correctly, so that a Zulip\nserver can change these values to manage the trade-off between load and\nfreshness of presence data.\n\n**Changes**: New in Zulip 7.0 (feature level 164). Clients should use 60\nfor older Zulip servers, since that's the value that was hardcoded in the\nZulip mobile apps prior to this parameter being introduced.\n",
                      })
                      .exactOptional(),
                    server_presence_offline_threshold_seconds: z
                      .int()
                      .meta({
                        description:
                          "Present if `realm` is present in `fetch_event_types`.\n\nHow old a presence timestamp for a given user can be before the user\nshould be displayed as offline by clients displaying Zulip presence\ndata. See the related `server_presence_ping_interval_seconds` for details.\n\n**Changes**: New in Zulip 7.0 (feature level 164). Clients should use 140\nfor older Zulip servers, since that's the value that was hardcoded in the\nZulip client apps prior to this parameter being introduced.\n",
                      })
                      .exactOptional(),
                    server_typing_started_expiry_period_milliseconds: z
                      .int()
                      .meta({
                        description:
                          "Present if `realm` is present in `fetch_event_types`.\n\nFor clients implementing [typing notifications](/api/set-typing-status)\nprotocol, the time interval in milliseconds that the client should wait\nfor additional [typing start](/api/get-events#typing-start) events from\nthe server before removing an active typing indicator.\n\n**Changes**: New in Zulip 8.0 (feature level 204). Clients should use 15000\nfor older Zulip servers, since that's the value that was hardcoded in the\nZulip apps prior to this parameter being introduced.\n",
                      })
                      .exactOptional(),
                    server_typing_stopped_wait_period_milliseconds: z
                      .int()
                      .meta({
                        description:
                          "Present if `realm` is present in `fetch_event_types`.\n\nFor clients implementing [typing notifications](/api/set-typing-status)\nprotocol, the time interval in milliseconds that the client should wait\nwhen a user stops interacting with the compose UI before sending a stop\nnotification to the server.\n\n**Changes**: New in Zulip 8.0 (feature level 204). Clients should use 5000\nfor older Zulip servers, since that's the value that was hardcoded in the\nZulip apps prior to this parameter being introduced.\n",
                      })
                      .exactOptional(),
                    server_typing_started_wait_period_milliseconds: z
                      .int()
                      .meta({
                        description:
                          "Present if `realm` is present in `fetch_event_types`.\n\nFor clients implementing [typing notifications](/api/set-typing-status)\nprotocol, the time interval in milliseconds that the client should use\nto send regular start notifications to the server to indicate that the\nuser is still actively interacting with the compose UI.\n\n**Changes**: New in Zulip 8.0 (feature level 204). Clients should use 10000\nfor older Zulip servers, since that's the value that was hardcoded in the\nZulip apps prior to this parameter being introduced.\n",
                      })
                      .exactOptional(),
                    scheduled_messages: z
                      .array(ScheduledMessageSchema)
                      .meta({
                        description:
                          'Present if `scheduled_messages` is present in `fetch_event_types`.\n\nAn array of all undelivered scheduled messages by the user.\n\n**Changes**: New in Zulip 7.0 (feature level 179).\n',
                      })
                      .exactOptional(),
                    reminders: z
                      .array(ReminderSchema)
                      .meta({
                        description:
                          'Present if `reminders` is present in `fetch_event_types`.\n\nAn array of all undelivered reminders scheduled by the user.\n\n**Changes**: New in Zulip 11.0 (feature level 399).\n',
                      })
                      .exactOptional(),
                    muted_topics: z
                      .array(z.array(z.xor([z.string(), z.int()])))
                      .meta({
                        description:
                          'Present if `muted_topics` is present in `fetch_event_types`.\n\nArray of tuples, where each tuple describes a muted topic.\nThe first element of the tuple is the channel name in which the topic\nhas to be muted, the second element is the topic name to be muted\nand the third element is an integer UNIX timestamp representing\nwhen the topic was muted.\n\n**Changes**: Deprecated in Zulip 6.0 (feature level 134). Starting\nwith this version, `muted_topics` will only be present in the\nresponse if the `user_topic` object, which generalizes and replaces\nthis field, is not explicitly requested via `fetch_event_types`.\n\nBefore Zulip 3.0 (feature level 1), the `muted_topics`\narray objects were 2-item tuples and did not include the timestamp\ninformation for when the topic was muted.\n',
                        deprecated: true,
                      })
                      .exactOptional(),
                    muted_users: z
                      .array(
                        z
                          .strictObject({
                            id: z
                              .int()
                              .meta({ description: 'The ID of the muted user.\n' })
                              .exactOptional(),
                            timestamp: z
                              .int()
                              .meta({
                                description:
                                  'An integer UNIX timestamp representing when the user was muted.\n',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Object containing the user ID and timestamp of a muted user.\n',
                          }),
                      )
                      .meta({
                        description:
                          'Present if `muted_users` is present in `fetch_event_types`.\n\nA list of dictionaries where each dictionary describes\na [muted user](/api/mute-user).\n\n**Changes**: New in Zulip 4.0 (feature level 48).\n',
                      })
                      .exactOptional(),
                    presences: z
                      .record(
                        z.string(),
                        z
                          .xor([
                            ModernPresenceFormatSchema,
                            z
                              .record(z.string(), LegacyPresenceFormatSchema)
                              .meta({
                                description:
                                  '`{user_email}`: Presence data (legacy format) for the user with\nthe specified Zulip API email.\n',
                              }),
                          ])
                          .meta({
                            description:
                              'Will be one of these two formats (modern or legacy) for user\npresence data:\n',
                          }),
                      )
                      .meta({
                        description:
                          'Present if `presence` is present in `fetch_event_types`.\n\nA dictionary where each entry describes the presence details of a\nuser in the Zulip organization.\n\nThe format of the entry (modern or legacy) depends on the value of\n[`slim_presence`](#parameter-slim_presence).\n\nUsers who have been offline for multiple weeks may not appear in this object.\n',
                      })
                      .exactOptional(),
                    presence_last_update_id: z
                      .int()
                      .meta({
                        description:
                          'Present if `presence` is present in `fetch_event_types`.\n\nProvides the `last_update_id` value of the latest presence data fetched by\nthe server and included in the response in `presences`. This can be used\nas the value of the `presence_last_update_id` parameter when polling\nfor presence data at the [/users/me/presence](/api/update-presence) endpoint\nto tell the server to only fetch the relevant newer data in order to skip\nredundant already-known presence information.\n\n**Changes**: New in Zulip 9.0 (feature level 263).\n',
                      })
                      .exactOptional(),
                    server_timestamp: z
                      .number()
                      .meta({
                        description:
                          'Present if `presence` is present in `fetch_event_types`.\n\nThe time when the server fetched the\n`presences` data included in the response.\nMatches the similar field in presence\nresponses.\n\n**Changes**: New in Zulip 5.0 (feature level 70).\n',
                      })
                      .exactOptional(),
                    realm_domains: z
                      .array(RealmDomainSchema)
                      .meta({
                        description:
                          'Present if `realm_domains` is present in `fetch_event_types`.\n\nAn array of dictionaries where each dictionary describes an allowed domain\nfor [user account email addresses](/help/restrict-account-creation).\n',
                      })
                      .exactOptional(),
                    realm_emoji: z
                      .record(z.string(), RealmEmojiSchema)
                      .meta({
                        description:
                          'Present if `realm_emoji` is present in `fetch_event_types`.\n\nAn object in which keys are RealmEmoji ids, and the\nvalues describe the custom emoji for that id.\n',
                      })
                      .exactOptional(),
                    realm_linkifiers: z
                      .array(
                        z.strictObject({
                          pattern: z
                            .string()
                            .meta({
                              description:
                                'The [Python regular expression](https://docs.python.org/3/howto/regex.html)\npattern which represents the pattern that should be linkified on matching.\n',
                            })
                            .exactOptional(),
                          url_template: z
                            .string()
                            .meta({
                              description:
                                'The [RFC 6570](https://www.rfc-editor.org/rfc/rfc6570.html) compliant URL\ntemplate with which the pattern matching string should be linkified.\n\n**Changes**: New in Zulip 7.0 (feature level 176). This replaced `url_format`,\nwhich contained a URL format string.\n',
                            })
                            .exactOptional(),
                          id: z
                            .int()
                            .meta({ description: 'The ID of the linkifier.\n' })
                            .exactOptional(),
                        }),
                      )
                      .meta({
                        description:
                          'Present if `realm_linkifiers` is present in `fetch_event_types`.\n\nAn ordered array of objects where each object describes a single\n[linkifier](/help/add-a-custom-linkifier).\n\nThe order of the array reflects the order that each\nlinkifier should be processed when linkifying messages\nand topics. By default, new linkifiers are ordered\nlast. This order can be modified with [`PATCH\n/realm/linkifiers`](/api/reorder-linkifiers).\n\nClients will receive an empty array unless the event queue is\nregistered with the client capability `{"linkifier_url_template": true}`.\nSee [`client_capabilities`](/api/register-queue#parameter-client_capabilities)\nparameter for how this can be specified.\n\n**Changes**: Before Zulip 7.0 (feature level 176), the\n`linkifier_url_template` client capability was not required. The\nrequirement was added because linkifiers were updated to contain\na URL template instead of a URL format string, which was a not\nbackwards-compatible change.\n\nNew in Zulip 4.0 (feature level 54). Clients can access this data for\nservers on earlier feature levels via the legacy `realm_filters` property.\n',
                      })
                      .exactOptional(),
                    realm_filters: z
                      .array(z.array(z.xor([z.int(), z.string()])))
                      .meta({
                        description:
                          'Legacy property for [linkifiers](/help/add-a-custom-linkifier).\nPresent if `realm_filters` is present in `fetch_event_types`.\n\nWhen present, this is always an empty array.\n\n**Changes**: Prior to Zulip 7.0 (feature level 176), this was\nan array of tuples, where each tuple described a linkifier. The first\nelement of the tuple was a string regex pattern which represented the\npattern to be linkified on matching, for example `"#(?P<id>[123])"`.\nThe second element was a URL format string that the pattern should be\nlinkified with. A URL format string for the above example would be\n`"https://realm.com/my_realm_filter/%(id)s"`. And the third element\nwas the ID of the realm filter.\n\n**Deprecated** in Zulip 4.0 (feature level 54), replaced by the\n`realm_linkifiers` key.\n',
                        deprecated: true,
                      })
                      .exactOptional(),
                    realm_playgrounds: z
                      .array(RealmPlaygroundSchema)
                      .meta({
                        description:
                          'Present if `realm_playgrounds` is present in `fetch_event_types`.\n\nAn array of dictionaries where each dictionary describes a\n[code playground](/help/code-blocks#code-playgrounds) configured for this Zulip organization.\n\n**Changes**: New in Zulip 4.0 (feature level 49).\n',
                      })
                      .exactOptional(),
                    realm_user_groups: z
                      .array(UserGroupSchema)
                      .meta({
                        description:
                          'Present if `realm_user_groups` is present in `fetch_event_types`.\n\nAn array of dictionaries where each dictionary describes a\n[user group](/help/user-groups) in the Zulip organization.\n\nDeactivated groups will only be included if `include_deactivated_groups`\nclient capability is set to `true`.\n\n**Changes**: Prior to Zulip 10.0 (feature level 294), deactivated\ngroups were included for all the clients.\n',
                      })
                      .exactOptional(),
                    realm_bots: z
                      .array(BotSchema)
                      .meta({
                        description:
                          "Present if `realm_bot` is present in `fetch_event_types`.\n\nAn array of dictionaries where each dictionary describes a bot that the\ncurrent user can administer. If the current user is an organization\nadministrator, this will include all bots in the organization. Otherwise,\nit will only include bots owned by the user (either because the user created\nthe bot or an administrator transferred the bot's ownership to the user).\n\n**Changes**: Removed `avatar_url`, `bot_type`, `email`, `full_name`, `is_active`\nand `owner_id` fields from the dictionary in Zulip 12.0 (feature level 474).\nClients can get all these data from the corresponding user object.\n\nRemoved `api_key` field from the dictionary in Zulip 12.0 (feature level 474).\nClients now use [`GET /bots/{bot_id}/api_key`](/api/get-bot-api-key)\nto get api key for the bot.\n",
                      })
                      .exactOptional(),
                    realm_embedded_bots: z
                      .array(
                        z
                          .strictObject({
                            name: z
                              .string()
                              .meta({ description: 'The name of the bot.\n' })
                              .exactOptional(),
                            config: BotConfigurationSchema.exactOptional(),
                          })
                          .meta({
                            description:
                              'Object containing details of an embedded bot. Embedded bots are an experimental\nfeature not enabled in production yet.\n',
                          }),
                      )
                      .meta({
                        description:
                          'Present if `realm_embedded_bots` is present in `fetch_event_types`.\n\nAn array of dictionaries where each dictionary describes an type of embedded\nbot that is available to be configured on this Zulip server.\n\nClients only need these data if they contain UI for creating or administering bots.\n',
                      })
                      .exactOptional(),
                    realm_incoming_webhook_bots: z
                      .array(
                        z
                          .strictObject({
                            name: z
                              .string()
                              .meta({
                                description:
                                  'A machine-readable unique name identifying the integration, all-lower-case without\nspaces.\n',
                              })
                              .exactOptional(),
                            display_name: z
                              .string()
                              .meta({
                                description:
                                  'A human-readable display name identifying the integration that this bot implements,\nintended to be used in menus for selecting which integration to create.\n\n**Changes**: New in Zulip 8.0 (feature level 207).\n',
                              })
                              .exactOptional(),
                            all_event_types: z
                              .array(z.string())
                              .nullable()
                              .meta({
                                description:
                                  "For incoming webhook integrations that support the Zulip server filtering incoming\nevents, the list of event types supported by it.\n\nA null value will be present if this incoming webhook integration doesn't support\nsuch filtering.\n\n**Changes**: New in Zulip 8.0 (feature level 207).\n",
                              })
                              .exactOptional(),
                            config_options: WebhookConfigOptionSchema.exactOptional(),
                            url_options: WebhookUrlOptionSchema.exactOptional(),
                          })
                          .meta({ description: 'Object containing details of the bot.\n' }),
                      )
                      .meta({
                        description:
                          'Present if `realm_incoming_webhook_bots` is present in `fetch_event_types`.\n\nAn array of dictionaries where each dictionary describes a type of incoming webhook\nintegration that is available to be configured on this Zulip server.\n\nClients only need these data if they contain UI for creating or administering bots.\n',
                      })
                      .exactOptional(),
                    recent_private_conversations: z
                      .array(
                        z
                          .strictObject({
                            max_message_id: z
                              .int()
                              .meta({
                                description:
                                  'The highest message ID of the conversation, intended to support sorting\nthe conversations by recency.\n',
                              })
                              .exactOptional(),
                            user_ids: z
                              .array(z.int())
                              .meta({
                                description:
                                  'The list of users other than the current user in the direct message\nconversation. This will be an empty list for direct messages sent to\noneself.\n',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              "Object describing a single recent direct conversation in the user's history.\n",
                          }),
                      )
                      .meta({
                        description:
                          'Present if `recent_private_conversations` is present in `fetch_event_types`.\n\nAn array of dictionaries containing data on all direct message and group direct message\nconversations that the user has received (or sent) messages in, organized by\nconversation. This data set is designed to support UI elements such as the\n"Direct messages" widget in the web application showing recent direct message\nconversations that the user has participated in.\n\n"Recent" is defined as the server\'s discretion; the original implementation\ninterpreted that as "the 1000 most recent direct messages the user received".\n',
                      })
                      .exactOptional(),
                    navigation_views: z
                      .array(NavigationViewSchema)
                      .meta({
                        description:
                          "Present if `navigation_views` is present in `fetch_event_types`.\nAn array of dictionaries containing data on all of the current user's\nnavigation views.\n\n**Changes**: New in Zulip 11.0 (feature level 390).\n",
                      })
                      .exactOptional(),
                    saved_snippets: z
                      .array(SavedSnippetSchema)
                      .meta({
                        description:
                          "Present if `saved_snippets` is present in `fetch_event_types`.\n\nAn array of dictionaries containing data on all of the current user's\nsaved snippets.\n\n**Changes**: New in Zulip 10.0 (feature level 297).\n",
                      })
                      .exactOptional(),
                    subscriptions: z
                      .array(SubscriptionSchema)
                      .meta({
                        description:
                          "Present if `subscription` is present in `fetch_event_types`.\n\nA array of dictionaries where each dictionary describes the properties\nof a channel the user is subscribed to (as well as that user's\npersonal per-channel settings).\n\n**Changes**: Removed `email_address` field from the dictionary\nin Zulip 8.0 (feature level 226).\n\nRemoved `role` field from the dictionary\nin Zulip 6.0 (feature level 133).\n",
                      })
                      .exactOptional(),
                    unsubscribed: z
                      .array(SubscriptionSchema)
                      .meta({
                        description:
                          'Present if `subscription` is present in `fetch_event_types`.\n\nA array of dictionaries where each dictionary describes one of the\nchannels the user has unsubscribed from but was previously subscribed to\nalong with the subscription details.\n\nUnlike `never_subscribed`, the user might have messages in their personal\nmessage history that were sent to these channels.\n\n**Changes**: Prior to Zulip 10.0 (feature level 349), if a user was\nin `can_administer_channel_group` of a channel that they had\nunsubscribed from, but not an organization administrator, the channel\nin question would not be part of this array.\n\nRemoved `email_address` field from the dictionary\nin Zulip 8.0 (feature level 226).\n\nRemoved `role` field from the dictionary\nin Zulip 6.0 (feature level 133).\n',
                      })
                      .exactOptional(),
                    never_subscribed: z
                      .array(
                        z.intersection(
                          BasicChannelBaseSchema,
                          z.strictObject({
                            stream_id: z.any().exactOptional(),
                            name: z.any().exactOptional(),
                            is_archived: z.any().exactOptional(),
                            description: z.any().exactOptional(),
                            date_created: z.any().exactOptional(),
                            creator_id: z.any().nullable().exactOptional(),
                            invite_only: z.any().exactOptional(),
                            rendered_description: z.any().exactOptional(),
                            is_web_public: z.any().exactOptional(),
                            stream_post_policy: z.any().exactOptional(),
                            message_retention_days: z.any().nullable().exactOptional(),
                            default_push_notifications: z.any().exactOptional(),
                            history_public_to_subscribers: z.any().exactOptional(),
                            topics_policy: z.any().exactOptional(),
                            first_message_id: z.any().nullable().exactOptional(),
                            folder_id: z.any().nullable().exactOptional(),
                            is_recently_active: z.any().exactOptional(),
                            is_announcement_only: z.any().exactOptional(),
                            can_add_subscribers_group: z.any().exactOptional(),
                            can_remove_subscribers_group: z.any().exactOptional(),
                            can_administer_channel_group: z.any().exactOptional(),
                            can_delete_any_message_group: z.any().exactOptional(),
                            can_delete_own_message_group: z.any().exactOptional(),
                            can_move_messages_out_of_channel_group: z.any().exactOptional(),
                            can_move_messages_within_channel_group: z.any().exactOptional(),
                            can_send_message_group: z.any().exactOptional(),
                            can_subscribe_group: z.any().exactOptional(),
                            can_resolve_topics_group: z.any().exactOptional(),
                            can_create_topic_group: z.any().exactOptional(),
                            subscriber_count: z.any().exactOptional(),
                            stream_weekly_traffic: z
                              .int()
                              .nullable()
                              .meta({
                                description:
                                  'The average number of messages sent to the channel per week, as\nestimated based on recent weeks, rounded to the nearest integer.\n\nIf `null`, the channel was recently created and there is\ninsufficient data to estimate the average traffic.\n',
                              })
                              .exactOptional(),
                            subscribers: z
                              .array(z.int())
                              .meta({
                                description:
                                  'A list of user IDs of users who are subscribed\nto the channel. Included only if `include_subscribers` is `true`.\n\nIf a user is not allowed to know the subscribers for\na channel, we will send an empty array. API authors\nshould use other data to determine whether users like\nguest users are forbidden to know the subscribers.\n',
                              })
                              .exactOptional(),
                            partial_subscribers: z
                              .array(z.int())
                              .meta({
                                description:
                                  'If [`include_subscribers="partial"`](/api/get-subscriptions#parameter-include_subscribers)\nwas requested, the server may, at its discretion, send a\n`partial_subscribers` list rather than a `subscribers` list\nfor channels with a large number of subscribers.\n\nThe `partial_subscribers` list contains an arbitrary\nsubset of the channel\'s subscribers that is guaranteed\nto include all bot user subscribers as well as all\nusers who have been active in the last 14 days, but\notherwise can be chosen arbitrarily by the server.\n\nIf a user is not allowed to know the subscribers for\na channel, we will send an empty array. API authors\nshould use other data to determine whether users like\nguest users are forbidden to know the subscribers.\n\n**Changes**: New in Zulip 11.0 (feature level 412).\n',
                              })
                              .exactOptional(),
                          }),
                        ),
                      )
                      .meta({
                        description:
                          'Present if `subscription` is present in `fetch_event_types`.\n\nA array of dictionaries where each dictionary describes one of the\nchannels that is visible to the user and the user has never been subscribed\nto.\n\nImportant for clients containing UI where one can browse channels to subscribe\nto.\n\n**Changes**: Before Zulip 10.0 (feature level 362), archived channels did\nnot appear in this list, even if the `archived_channels` [client\ncapability][client-capabilities] was declared by the client.\n\nPrior to Zulip 10.0 (feature level 349), if a user was\nin `can_administer_channel_group` of a channel that they never\nsubscribed to, but not an organization administrator, the channel\nin question would not be part of this array.\n',
                      })
                      .exactOptional(),
                    channel_folders: z
                      .array(ChannelFolderSchema)
                      .meta({
                        description:
                          'Present if `channel_folders` is present in `fetch_event_types`.\n\nAn array of dictionaries where each dictionary describes one\nof the channel folders in the organization.\n\nOnly channel folders with one or more public web channels are\nvisible to spectators.\n\n**Changes**: New in Zulip 11.0 (feature level 389).\n',
                      })
                      .exactOptional(),
                    unread_msgs: z
                      .strictObject({
                        count: z
                          .int()
                          .meta({
                            description:
                              'The total number of unread messages to display. This includes one-on-one and group\ndirect messages, as well as channel messages that are not [muted](/help/mute-a-topic).\n\n**Changes**: Before Zulip 8.0 (feature level 213), the unmute and follow\ntopic features were not handled correctly in calculating this field.\n',
                          })
                          .exactOptional(),
                        pms: z
                          .array(
                            z.strictObject({
                              other_user_id: z
                                .int()
                                .meta({
                                  description:
                                    "The user ID of the other participant in this one-on-one direct\nmessage conversation. Will be the current user's ID for messages\nthat they sent in a one-on-one direct message conversation with\nthemself.\n\n**Changes**: New in Zulip 5.0 (feature level 119), replacing\nthe less clearly named `sender_id` field.\n",
                                })
                                .exactOptional(),
                              sender_id: z
                                .int()
                                .meta({
                                  description:
                                    'Old name for the `other_user_id` field. Clients should access\nthis field in Zulip server versions that do not yet support\n`other_user_id`.\n\n**Changes**: Deprecated in Zulip 5.0 (feature level 119).\nWe expect to provide a next version of the full `unread_msgs`\nAPI before removing this legacy name.\n',
                                  deprecated: true,
                                })
                                .exactOptional(),
                              unread_message_ids: z
                                .array(z.int())
                                .meta({
                                  description:
                                    'The message IDs of the recent unread direct messages sent\nby either user in this one-on-one direct message conversation,\nsorted in ascending order.\n',
                                })
                                .exactOptional(),
                            }),
                          )
                          .meta({
                            description:
                              'An array of objects where each object contains details of unread\none-on-one direct messages with a specific user.\n\nNote that it is possible for a message that the current user sent\nto the specified user to be marked as unread and thus appear here.\n',
                          })
                          .exactOptional(),
                        streams: z
                          .array(
                            z.strictObject({
                              topic: z
                                .string()
                                .meta({
                                  description:
                                    'The topic under which the messages were sent.\n\nNote that the empty string topic may have been rewritten by the server\nto the value of `realm_empty_topic_display_name` found in the\n[`POST /register`](/api/register-queue) response depending on the value\nof the `empty_topic_name` [client capability][client-capabilities].\n\n**Changes**: The `empty_topic_name` client capability is new in\nZulip 10.0 (feature level 334).\n\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n',
                                })
                                .exactOptional(),
                              stream_id: z
                                .int()
                                .meta({
                                  description:
                                    'The ID of the channel to which the messages were sent.\n',
                                })
                                .exactOptional(),
                              unread_message_ids: z
                                .array(z.int())
                                .meta({
                                  description:
                                    'The message IDs of the recent unread messages sent in this channel,\nsorted in ascending order.\n',
                                })
                                .exactOptional(),
                            }),
                          )
                          .meta({
                            description:
                              'An array of dictionaries where each dictionary contains details of all\nunread messages of a single subscribed channel. This includes muted channels\nand muted topics, even though those messages are excluded from `count`.\n\n**Changes**: Prior to Zulip 5.0 (feature level 90), these objects\nincluded a `sender_ids` property, which listed the set of IDs of\nusers who had sent the unread messages.\n',
                          })
                          .exactOptional(),
                        huddles: z
                          .array(
                            z.strictObject({
                              user_ids_string: z
                                .string()
                                .meta({
                                  description:
                                    'A string containing the IDs of all users in the group\ndirect message conversation, including the current user,\nseparated by commas and sorted numerically; for example:\n`"1,2,3"`.\n',
                                })
                                .exactOptional(),
                              unread_message_ids: z
                                .array(z.int())
                                .meta({
                                  description:
                                    'The message IDs of the recent unread messages which have been sent in\nthis group direct message conversation, sorted in ascending order.\n',
                                })
                                .exactOptional(),
                            }),
                          )
                          .meta({
                            description:
                              'An array of objects where each object contains details of unread\ngroup direct messages with a specific group of users.\n',
                          })
                          .exactOptional(),
                        mentions: z
                          .array(z.int())
                          .meta({
                            description:
                              'Array containing the IDs of all unread messages in which the user was\nmentioned directly, and unread [non-muted](/help/mute-a-topic) messages\nin which the user was mentioned through a wildcard.\n\n**Changes**: Before Zulip 8.0 (feature level 213), the unmute and follow\ntopic features were not handled correctly in calculating this field.\n',
                          })
                          .exactOptional(),
                        old_unreads_missing: z
                          .boolean()
                          .meta({
                            description:
                              'Whether this data set was truncated because the user has too many\nunread messages. When truncation occurs, only the most recent\n`MAX_UNREAD_MESSAGES` (currently 50000) messages will be considered\nwhen forming this response. When `true`, we recommend that clients\ndisplay a warning, as they are likely to produce erroneous results\nuntil reloaded with the user having fewer than `MAX_UNREAD_MESSAGES`\nunread messages.\n\n**Changes**: New in Zulip 4.0 (feature level 44).\n',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'Present if `message` and `update_message_flags` are both present in\n`event_types`.\n\nA set of data structures describing the conversations containing\nthe 50000 most recent unread messages the user has received. This will usually\ncontain every unread message the user has received, but clients should support\nusers with even more unread messages (and not hardcode the number 50000).\n',
                      })
                      .exactOptional(),
                    starred_messages: z
                      .array(z.int())
                      .meta({
                        description:
                          'Present if `starred_messages` is present in `fetch_event_types`.\n\nArray containing the IDs of all messages which have been\n[starred](/help/star-a-message) by the user.\n',
                      })
                      .exactOptional(),
                    streams: z
                      .array(BasicChannelSchema)
                      .meta({
                        description:
                          'Present if `stream` is present in `fetch_event_types`.\n\nArray of dictionaries where each dictionary contains details about\na single channel in the organization that is visible to the user.\n\nFor organization administrators, this will include all private channels\nin the organization.\n\n**Changes**: Before Zulip 11.0 (feature level 378), archived channels\ndid not appear in this list, even if the `archived_channels` [client\ncapability][client-capabilities] was declared by the client.\n\nAs of Zulip 8.0 (feature level 205), this will include all web-public\nchannels in the organization as well.\n',
                      })
                      .exactOptional(),
                    realm_default_streams: z
                      .array(z.int())
                      .meta({
                        description:
                          'Present if `default_streams` is present in `fetch_event_types`.\n\nAn array of IDs of all the [default channels](/help/set-default-streams-for-new-users)\nin the organization.\n\n**Changes**: Before Zulip 10.0 (feature level 330), we sent\narray of dictionaries where each dictionary contained details\nabout a single default stream for the Zulip organization.\n',
                      })
                      .exactOptional(),
                    realm_default_stream_groups: z
                      .array(DefaultChannelGroupSchema)
                      .meta({
                        description:
                          'Present if `default_stream_groups` is present in `fetch_event_types`.\n\nAn array of dictionaries where each dictionary contains details\nabout a single default channel group configured for this\nZulip organization.\n\nDefault channel groups are an experimental feature.\n',
                      })
                      .exactOptional(),
                    stop_words: z
                      .array(z.string())
                      .meta({
                        description:
                          "Present if `stop_words` is present in `fetch_event_types`.\n\nAn array containing the stop words used by the Zulip server's\nfull-text search implementation. Useful for showing helpful\nerror messages when a search returns limited results because\na stop word in the query was ignored.\n",
                      })
                      .exactOptional(),
                    user_status: z
                      .record(
                        z.string(),
                        z.intersection(
                          z
                            .any()
                            .meta({
                              description:
                                '`{user_id}`: Object containing the status details of a user\nwith the key of the object being the ID of the user.\n',
                            }),
                          UserStatusSchema,
                        ),
                      )
                      .meta({
                        description:
                          'Present if `user_status` is present in `fetch_event_types`.\n\nA dictionary which contains the [status](/help/status-and-availability)\nof all users in the Zulip organization who have set a status.\n\n**Changes**: The emoji parameters are new in Zulip 5.0 (feature level 86).\nPreviously, Zulip did not support emoji associated with statuses.\n',
                      })
                      .exactOptional(),
                    user_settings: z
                      .strictObject({
                        twenty_four_hour_time: z
                          .boolean()
                          .nullable()
                          .meta({
                            description:
                              "Whether time should be [displayed in 24-hour notation](/help/change-the-time-format).\n\nA `null` value indicates that the client should use the default time\nformat for the user's locale.\n\n**Changes**: Prior to Zulip 11.0 (feature level 408), `null`\nwas not a valid value for this setting. Note that it was not possible\nto actually set the time format to `null` at this feature level.\n",
                          })
                          .exactOptional(),
                        web_mark_read_on_scroll_policy: z
                          .int()
                          .meta({
                            description:
                              'Whether or not to mark messages as read when the user scrolls through their\nfeed.\n\n- 1 - Always\n- 2 - Only in conversation views\n- 3 - Never\n\n**Changes**: New in Zulip 7.0 (feature level 175). Previously, there was no\nway for the user to configure this behavior on the web, and the Zulip web and\ndesktop apps behaved like the "Always" setting when marking messages as read.\n',
                          })
                          .exactOptional(),
                        web_channel_default_view: z
                          .int()
                          .meta({
                            description:
                              'Web/desktop app setting controlling the default navigation\nbehavior when clicking on a channel link.\n\n- 1 - Top topic in the channel\n- 2 - Channel feed\n- 3 - List of topics\n- 4 - Top unread topic in channel\n\n**Changes**: The "Top unread topic in channel" is new in Zulip 11.0\n(feature level 401).\n\nThe "List of topics" option is new in Zulip 11.0 (feature level 383).\n\nNew in Zulip 9.0 (feature level 269). Previously, this\nwas not configurable, and every user had the "Channel feed" behavior.\n',
                          })
                          .exactOptional(),
                        starred_message_counts: z
                          .boolean()
                          .meta({
                            description:
                              'Whether clients should display the [number of starred\nmessages](/help/star-a-message#display-the-number-of-starred-messages).\n',
                          })
                          .exactOptional(),
                        receives_typing_notifications: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the user is configured to receive typing notifications from\nother users. The server will only deliver typing notifications events\nto users who for whom this is enabled.\n\n**Changes**: New in Zulip 9.0 (feature level 253). Previously, there were\nonly options to disable sending typing notifications.\n',
                          })
                          .exactOptional(),
                        web_suggest_update_timezone: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the user should be shown an alert, offering to update their\n[profile time zone](/help/change-your-timezone), when the time displayed\nfor the profile time zone differs from the current time displayed by the\ntime zone configured on their device.\n\n**Changes**: New in Zulip 10.0 (feature level 329).\n',
                          })
                          .exactOptional(),
                        fluid_layout_width: z
                          .boolean()
                          .meta({
                            description:
                              "Whether to use the [maximum available screen width](/help/enable-full-width-display)\nfor the web app's center panel (message feed, recent conversations) on wide screens.\n",
                          })
                          .exactOptional(),
                        high_contrast_mode: z
                          .boolean()
                          .meta({
                            description:
                              "This setting is reserved for use to control variations in Zulip's design\nto help visually impaired users.\n",
                          })
                          .exactOptional(),
                        web_font_size_px: z
                          .int()
                          .meta({
                            description:
                              'User-configured primary `font-size` for the web application, in pixels.\n\n**Changes**: New in Zulip 9.0 (feature level 245). Previously, font size was\nonly adjustable via browser zoom. Note that this setting was not fully\nimplemented at this feature level.\n',
                            examples: [14],
                          })
                          .exactOptional(),
                        web_line_height_percent: z
                          .int()
                          .meta({
                            description:
                              'User-configured primary `line-height` for the web application, in percent, so a\nvalue of 120 represents a `line-height` of 1.2.\n\n**Changes**: New in Zulip 9.0 (feature level 245). Previously, line height was\nnot user-configurable. Note that this setting was not fully implemented at this\nfeature level.\n',
                            examples: [122],
                          })
                          .exactOptional(),
                        color_scheme: z
                          .int()
                          .meta({
                            description:
                              'Controls which [color theme](/help/dark-theme) to use.\n\n- 1 - Automatic\n- 2 - Dark theme\n- 3 - Light theme\n\nAutomatic detection is implementing using the standard `prefers-color-scheme`\nmedia query.\n',
                          })
                          .exactOptional(),
                        translate_emoticons: z
                          .boolean()
                          .meta({
                            description:
                              'Whether to [translate emoticons to emoji](/help/configure-emoticon-translations)\nin messages the user sends.\n',
                          })
                          .exactOptional(),
                        display_emoji_reaction_users: z
                          .boolean()
                          .meta({
                            description:
                              'Whether to display the names of reacting users on a message.\n\nWhen enabled, clients should display the names of reacting\nusers, rather than a count, for messages with few total\nreactions. The ideal cutoff may depend on the space\navailable for displaying reactions; the official web\napplication displays names when 3 or fewer total reactions\nare present with this setting enabled.\n\n**Changes**: New in Zulip 6.0 (feature level 125).\n',
                          })
                          .exactOptional(),
                        default_language: z
                          .string()
                          .meta({
                            description:
                              'What [default language](/help/change-your-language) to use for the account.\n\nThis controls both the Zulip UI as well as email notifications sent to the user.\n\nThe value needs to be a standard language code that the Zulip server has\ntranslation data for; for example, `"en"` for English or `"de"` for German.\n',
                          })
                          .exactOptional(),
                        web_home_view: z
                          .string()
                          .meta({
                            description:
                              'The [home view](/help/configure-home-view) used when opening a new\nZulip web app window or hitting the `Esc` keyboard shortcut repeatedly.\n\n- "recent" - Recent conversations view\n- "inbox" - Inbox view\n- "all_messages" - Combined feed view\n\n**Changes**: Before Zulip 12.0 (feature level 454), the Recent\nview had `"recent_topics"` as its string encoding.\n\nNew in Zulip 8.0 (feature level 219). Previously, this was\ncalled `default_view`, which was new in Zulip 4.0 (feature level 42).\n',
                          })
                          .exactOptional(),
                        web_escape_navigates_to_home_view: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the escape key navigates to the\n[configured home view](/help/configure-home-view).\n\n**Changes**: New in Zulip 8.0 (feature level 219). Previously, this\nwas called `escape_navigates_to_default_view`, which was new in Zulip\n5.0 (feature level 107).\n',
                          })
                          .exactOptional(),
                        left_side_userlist: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the users list on left sidebar in narrow windows.\n\nThis feature is not heavily used and is likely to be reworked.\n',
                          })
                          .exactOptional(),
                        emojiset: z
                          .string()
                          .meta({
                            description:
                              'The user\'s configured [emoji set](/help/emoji-and-emoticons#use-emoticons),\nused to display emoji to the user everywhere they appear in the UI.\n\n- "google" - Google modern\n- "twitter" - Twitter\n- "text" - Plain text\n',
                          })
                          .exactOptional(),
                        demote_inactive_streams: z
                          .int()
                          .meta({
                            description:
                              'Whether to [hide inactive channels](/help/manage-inactive-channels) in the left sidebar.\n\n- 1 - Automatic\n- 2 - Always\n- 3 - Never\n',
                          })
                          .exactOptional(),
                        user_list_style: z
                          .int()
                          .meta({
                            description:
                              'The style selected by the user for the right sidebar user list.\n\n- 1 - Compact\n- 2 - With status\n- 3 - With avatar and status\n\n**Changes**: New in Zulip 6.0 (feature level 141).\n',
                          })
                          .exactOptional(),
                        web_animate_image_previews: z
                          .string()
                          .meta({
                            description:
                              'Controls how animated images should be played in the message feed in the web/desktop application.\n\n- "always" - Always play the animated images in the message feed.\n- "on_hover" - Play the animated images on hover over them in the message feed.\n- "never" - Never play animated images in the message feed.\n\n**Changes**: New in Zulip 9.0 (feature level 275).\n',
                          })
                          .exactOptional(),
                        web_stream_unreads_count_display_policy: z
                          .int()
                          .meta({
                            description:
                              'Configuration for which channels should be displayed with a numeric unread count in the left sidebar.\nChannels that do not have an unread count will have a simple dot indicator for whether there are any\nunread messages.\n\n- 1 - All channels\n- 2 - Unmuted channels and topics\n- 3 - No channels\n\n**Changes**: New in Zulip 8.0 (feature level 210).\n',
                          })
                          .exactOptional(),
                        hide_ai_features: z
                          .boolean()
                          .meta({
                            description:
                              'Controls whether user wants AI features like topic summarization to\nbe hidden in all Zulip clients.\n\n**Changes**: New in Zulip 10.0 (feature level 350).\n',
                          })
                          .exactOptional(),
                        web_inbox_show_channel_folders: z
                          .boolean()
                          .meta({
                            description:
                              "Determines whether [channel folders](/help/channel-folders)\nare used to organize how conversations with unread messages\nare displayed in the web/desktop application's Inbox view.\n\n**Changes**: New in Zulip 12.0 (feature level 431).\n",
                          })
                          .exactOptional(),
                        web_left_sidebar_topics_order: z
                          .int()
                          .meta({
                            description:
                              "Whether the web/desktop application's left sidebar lists a\nchannel's resolved topics after its unresolved ones.\nSubscriptions can override this per channel with the\nsubscription property of the same name.\n\n- 1 - All topics in order of recent activity\n- 2 - Resolved topics after unresolved topics\n\n**Changes**: New in Zulip 14.0 (feature level 525).\n",
                          })
                          .exactOptional(),
                        web_left_sidebar_show_channel_folders: z
                          .boolean()
                          .meta({
                            description:
                              "Determines whether [channel folders](/help/channel-folders)\nare used to organize how channels are displayed in the\nweb/desktop application's left sidebar.\n\n**Changes**: New in Zulip 11.0 (feature level 411).\n",
                          })
                          .exactOptional(),
                        web_left_sidebar_unreads_count_summary: z
                          .boolean()
                          .meta({
                            description:
                              "Determines whether the web/desktop application's left sidebar displays\nthe unread message count summary.\n\n**Changes**: New in Zulip 11.0 (feature level 398).\n",
                          })
                          .exactOptional(),
                        timezone: z
                          .string()
                          .meta({
                            description:
                              "The IANA identifier of the user's [profile time zone](/help/change-your-timezone),\nwhich is used primarily to display the user's local time to other users.\n",
                          })
                          .exactOptional(),
                        enter_sends: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the user setting for [sending on pressing Enter](/help/configure-send-message-keys)\nin the compose box is enabled.\n',
                          })
                          .exactOptional(),
                        enable_drafts_synchronization: z
                          .boolean()
                          .meta({
                            description:
                              'A boolean parameter to control whether synchronizing drafts is enabled for\nthe user. When synchronization is disabled, all drafts stored in the server\nwill be automatically deleted from the server.\n\nThis does not do anything (like sending events) to delete local copies of\ndrafts stored in clients.\n',
                          })
                          .exactOptional(),
                        enable_stream_desktop_notifications: z
                          .boolean()
                          .meta({
                            description:
                              'Enable visual desktop notifications for channel messages.\n',
                          })
                          .exactOptional(),
                        enable_stream_email_notifications: z
                          .boolean()
                          .meta({
                            description: 'Enable email notifications for channel messages.\n',
                          })
                          .exactOptional(),
                        enable_stream_push_notifications: z
                          .boolean()
                          .meta({
                            description: 'Enable mobile notifications for channel messages.\n',
                          })
                          .exactOptional(),
                        enable_stream_audible_notifications: z
                          .boolean()
                          .meta({
                            description:
                              'Enable audible desktop notifications for channel messages.\n',
                          })
                          .exactOptional(),
                        notification_sound: z
                          .string()
                          .meta({ description: 'Notification sound name.\n' })
                          .exactOptional(),
                        enable_desktop_notifications: z
                          .boolean()
                          .meta({
                            description:
                              'Enable visual desktop notifications for direct messages and @-mentions.\n',
                          })
                          .exactOptional(),
                        enable_sounds: z
                          .boolean()
                          .meta({
                            description:
                              'Enable audible desktop notifications for direct messages and\n@-mentions.\n',
                          })
                          .exactOptional(),
                        enable_followed_topic_desktop_notifications: z
                          .boolean()
                          .meta({
                            description:
                              'Enable visual desktop notifications for messages sent to followed topics.\n\n**Changes**: New in Zulip 8.0 (feature level 189).\n',
                          })
                          .exactOptional(),
                        enable_followed_topic_email_notifications: z
                          .boolean()
                          .meta({
                            description:
                              'Enable email notifications for messages sent to followed topics.\n\n**Changes**: New in Zulip 8.0 (feature level 189).\n',
                          })
                          .exactOptional(),
                        enable_followed_topic_push_notifications: z
                          .boolean()
                          .meta({
                            description:
                              'Enable push notifications for messages sent to followed topics.\n\n**Changes**: New in Zulip 8.0 (feature level 189).\n',
                          })
                          .exactOptional(),
                        enable_followed_topic_audible_notifications: z
                          .boolean()
                          .meta({
                            description:
                              'Enable audible desktop notifications for messages sent to followed topics.\n\n**Changes**: New in Zulip 8.0 (feature level 189).\n',
                          })
                          .exactOptional(),
                        email_notifications_batching_period_seconds: z
                          .int()
                          .meta({
                            description:
                              'The duration (in seconds) for which the server should wait to batch\nemail notifications before sending them.\n',
                          })
                          .exactOptional(),
                        enable_offline_email_notifications: z
                          .boolean()
                          .meta({
                            description:
                              'Enable email notifications for direct messages and @-mentions received\nwhen the user is offline.\n',
                          })
                          .exactOptional(),
                        enable_offline_push_notifications: z
                          .boolean()
                          .meta({
                            description:
                              'Enable mobile notification for direct messages and @-mentions received\nwhen the user is offline.\n',
                          })
                          .exactOptional(),
                        enable_online_push_notifications: z
                          .boolean()
                          .meta({
                            description:
                              'Enable mobile notification for direct messages and @-mentions received\nwhen the user is online.\n',
                          })
                          .exactOptional(),
                        enable_digest_emails: z
                          .boolean()
                          .meta({ description: 'Enable digest emails when the user is away.\n' })
                          .exactOptional(),
                        enable_marketing_emails: z
                          .boolean()
                          .meta({
                            description:
                              'Enable marketing emails. Has no function outside Zulip Cloud.\n',
                          })
                          .exactOptional(),
                        enable_login_emails: z
                          .boolean()
                          .meta({
                            description: 'Enable email notifications for new logins to account.\n',
                          })
                          .exactOptional(),
                        message_content_in_email_notifications: z
                          .boolean()
                          .meta({
                            description:
                              "Include the message's content in email notifications for new messages.\n",
                          })
                          .exactOptional(),
                        pm_content_in_desktop_notifications: z
                          .boolean()
                          .meta({
                            description:
                              'Include content of direct messages in desktop notifications.\n',
                          })
                          .exactOptional(),
                        wildcard_mentions_notify: z
                          .boolean()
                          .meta({
                            description:
                              'Whether wildcard mentions (E.g. @**all**) should send notifications\nlike a personal mention.\n',
                          })
                          .exactOptional(),
                        enable_followed_topic_wildcard_mentions_notify: z
                          .boolean()
                          .meta({
                            description:
                              'Whether wildcard mentions (e.g., @**all**) in messages sent to followed topics\nshould send notifications like a personal mention.\n\n**Changes**: New in Zulip 8.0 (feature level 189).\n',
                          })
                          .exactOptional(),
                        desktop_icon_count_display: z
                          .int()
                          .meta({
                            description:
                              'Unread count badge (appears in desktop sidebar and browser tab)\n\n- 1 - All unread messages\n- 2 - DMs, mentions, and followed topics\n- 3 - DMs and mentions\n- 4 - None\n\n**Changes**: In Zulip 8.0 (feature level 227), added `DMs, mentions,\nand followed topics` option, renumbering the options to insert it in\norder.\n',
                          })
                          .exactOptional(),
                        realm_name_in_email_notifications_policy: z
                          .int()
                          .meta({
                            description:
                              'Whether to [include organization name in subject of message notification\nemails](/help/email-notifications#include-organization-name-in-subject-line).\n\n- 1 - Automatic\n- 2 - Always\n- 3 - Never\n\n**Changes**: New in Zulip 7.0 (feature level 168), replacing the\nprevious `realm_name_in_notifications` boolean;\n`true` corresponded to `Always`, and `false` to `Never`.\n',
                          })
                          .exactOptional(),
                        automatically_follow_topics_policy: z
                          .int()
                          .meta({
                            description:
                              'Which [topics to follow automatically](/help/mute-a-topic).\n\n- 1 - Topics the user participates in\n- 2 - Topics the user sends a message to\n- 3 - Topics the user starts\n- 4 - Never\n\n**Changes**: New in Zulip 8.0 (feature level 214).\n',
                          })
                          .exactOptional(),
                        automatically_unmute_topics_in_muted_streams_policy: z
                          .int()
                          .meta({
                            description:
                              'Which [topics to unmute automatically in muted channels](/help/mute-a-topic).\n\n- 1 - Topics the user participates in\n- 2 - Topics the user sends a message to\n- 3 - Topics the user starts\n- 4 - Never\n\n**Changes**: New in Zulip 8.0 (feature level 214).\n',
                          })
                          .exactOptional(),
                        automatically_follow_topics_where_mentioned: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the server will automatically mark the user as following\ntopics where the user is mentioned.\n\n**Changes**: New in Zulip 8.0 (feature level 235).\n',
                          })
                          .exactOptional(),
                        resolved_topic_notice_auto_read_policy: z
                          .string()
                          .meta({
                            description:
                              'Controls whether the resolved-topic notices are marked as read.\n\n- "always" - Always mark resolved-topic notices as read.\n- "except_followed" - Mark resolved-topic notices as read in topics not followed by the user.\n- "never" - Never mark resolved-topic notices as read.\n\n**Changes**: New in Zulip 11.0 (feature level 385).\n',
                          })
                          .exactOptional(),
                        presence_enabled: z
                          .boolean()
                          .meta({
                            description:
                              'Display the presence status to other users when online.\n',
                          })
                          .exactOptional(),
                        available_notification_sounds: z
                          .array(z.string())
                          .meta({
                            description:
                              'Array containing the names of the notification sound options\nsupported by this Zulip server. Only relevant to support UI\nfor configuring notification sounds.\n',
                          })
                          .exactOptional(),
                        emojiset_choices: z
                          .array(
                            z
                              .strictObject({
                                key: z
                                  .string()
                                  .meta({
                                    description:
                                      'The key or the name of the emoji set which will be the value\nof `emojiset` if this emoji set is chosen.\n',
                                  })
                                  .exactOptional(),
                                text: z
                                  .string()
                                  .meta({ description: 'The text describing the emoji set.\n' })
                                  .exactOptional(),
                              })
                              .meta({ description: 'Object describing a emoji set.\n' }),
                          )
                          .meta({
                            description:
                              'Array of dictionaries where each dictionary describes an emoji set\nsupported by this version of the Zulip server.\n\nOnly relevant to clients with configuration UI for choosing an emoji set;\nthe currently selected emoji set is available in the `emojiset` key.\n\nSee [PATCH /settings](/api/update-settings) for details on\nthe meaning of this setting.\n',
                          })
                          .exactOptional(),
                        send_private_typing_notifications: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the user has chosen to send [typing\nnotifications](/help/typing-notifications)\nwhen composing direct messages. The client should send typing\nnotifications for direct messages if and only if this setting is enabled.\n\n**Changes**: New in Zulip 5.0 (feature level 105).\n',
                          })
                          .exactOptional(),
                        send_stream_typing_notifications: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the user has chosen to send [typing\nnotifications](/help/typing-notifications)\nwhen composing channel messages. The client should send typing\nnotifications for channel messages if and only if this setting is enabled.\n\n**Changes**: New in Zulip 5.0 (feature level 105).\n',
                          })
                          .exactOptional(),
                        send_read_receipts: z
                          .boolean()
                          .meta({
                            description:
                              "Whether other users are allowed to see whether you've\nread messages.\n\n**Changes**: New in Zulip 5.0 (feature level 105).\n",
                          })
                          .exactOptional(),
                        allow_private_data_export: z
                          .boolean()
                          .meta({
                            description:
                              'Whether organization administrators are allowed to\nexport your private data.\n\n**Changes**: New in Zulip 10.0 (feature level 293).\n',
                          })
                          .exactOptional(),
                        email_address_visibility: EmailAddressVisibilitySchema.exactOptional(),
                        web_navigate_to_sent_message: z
                          .boolean()
                          .meta({
                            description:
                              "Web/desktop app setting for whether the user's view should\nautomatically go to the conversation where they sent a message.\n\n**Changes**: New in Zulip 9.0 (feature level 268). Previously,\nthis behavior was not configurable.\n",
                          })
                          .exactOptional(),
                        web_right_click_opens_message_actions_menu: z
                          .boolean()
                          .meta({
                            description:
                              "Web/desktop app setting for whether right-clicking on a message\nopens the message actions menu instead of the browser's context menu.\n\n**Changes**: New in Zulip 14.0 (feature level 526).\n",
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          "Present if `user_settings` is present in `fetch_event_types`.\n\nA dictionary containing the user's personal settings.\n\n**Changes**: In Zulip 12.0 (feature level 439), removed deprecated,\nduplicate copies of many of these user settings from the top-level object.\nPreviously, clients that did not include the `user_settings_object`\n[client capability][client-capabilities] and included `update_display_settings`\nor `update_global_notifications` in `fetch_event_types` would receive those\nuser settings that predated feature level 89 in the top-level response.\n\nIn Zulip 10.0 (feature level 364), removed the `dense_mode` setting as we\nnow have `web_font_size_px` and `web_line_height_percent` settings for\nmore control.\n\nNew in Zulip 5.0 (feature level 89). Previously, user settings appeared\nin the top-level object; see the `user_settings_object`\n[client capability][client-capabilities] for backwards-compatibility.\n\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n",
                      })
                      .exactOptional(),
                    user_topics: z
                      .array(
                        z
                          .strictObject({
                            stream_id: z
                              .int()
                              .meta({
                                description: 'The ID of the channel to which the topic belongs.\n',
                              })
                              .exactOptional(),
                            topic_name: z
                              .string()
                              .meta({
                                description:
                                  'The name of the topic.\n\nNote that the empty string topic may have been rewritten by the server to\nthe value of `realm_empty_topic_display_name` found in the [`POST /register`](/api/register-queue)\nresponse depending on the value of the `empty_topic_name` [client capability][client-capabilities].\n\n**Changes**: The `empty_topic_name` client capability is new in\nZulip 10.0 (feature level 334).\n\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n',
                              })
                              .exactOptional(),
                            last_updated: z
                              .int()
                              .meta({
                                description:
                                  'An integer UNIX timestamp representing when the user-topic\nrelationship was changed.\n',
                              })
                              .exactOptional(),
                            visibility_policy: z
                              .int()
                              .meta({
                                description:
                                  "An integer indicating the user's visibility configuration for\nthe topic.\n\n- 1 = Muted. Used to record [muted topics](/help/mute-a-topic).\n- 2 = Unmuted. Used to record [unmuted topics](/help/mute-a-topic).\n- 3 = Followed. Used to record [followed topics](/help/follow-a-topic).\n\n**Changes**: In Zulip 7.0 (feature level 219), added followed as\na visibility policy option.\n\nIn Zulip 7.0 (feature level 170), added unmuted as a visibility\npolicy option.\n",
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              "Object describing the user's configuration for a given topic.\n",
                          }),
                      )
                      .meta({
                        description:
                          'Present if `user_topic` is present in `fetch_event_types`.\n\n**Changes**: New in Zulip 6.0 (feature level 134), deprecating and\nreplacing the previous `muted_topics` structure.\n',
                      })
                      .exactOptional(),
                    has_zoom_token: z
                      .boolean()
                      .meta({
                        description:
                          'Present if `video_calls` is present in `fetch_event_types`.\n\nA boolean which signifies whether the user has a Zoom token and has thus\ncompleted OAuth flow for the [Zoom integration](/help/configure-call-provider).\nClients need to know whether initiating Zoom OAuth is required before\ncreating a Zoom call.\n',
                      })
                      .exactOptional(),
                    has_webex_token: z
                      .boolean()
                      .meta({
                        description:
                          'Present if `video_calls` is present in `fetch_event_types`.\n\nA boolean that denotes whether the user has completed the OAuth flow for\nthe [Webex integration](/help/configure-call-provider). Clients need to\nknow whether initiating Webex OAuth flow is required before creating a\nWebex call.\n\n**Changes**: New in Zulip 12.0 (feature level 493).\n',
                      })
                      .exactOptional(),
                    has_google_meet_token: z
                      .boolean()
                      .meta({
                        description:
                          'Present if `video_calls` is present in `fetch_event_types`.\n\nA boolean that denotes whether the user has completed the OAuth flow for\nthe [Google Meet integration](/help/configure-call-provider). Clients need\nto know whether initiating Google Meet OAuth flow is required before\ncreating a Google Meet call.\n\n**Changes**: New in Zulip 13.0 (feature level 514).\n',
                      })
                      .exactOptional(),
                    giphy_api_key: z
                      .string()
                      .meta({
                        description:
                          "Present if `giphy` is present in `fetch_event_types`.\n\nGIPHY's client-side SDKs needs this API key to use the GIPHY API.\nGIPHY API keys are not secret (their main purpose appears to be\nallowing GIPHY to block a problematic app). Please don't use our API\nkey for an app unrelated to Zulip.\n\nDevelopers of clients should also read the\n[GIPHY API TOS](https://support.giphy.com/hc/en-us/articles/360028134111-GIPHY-API-Terms-of-Service-)\nbefore using this API key.\n\n**Changes**: Added in Zulip 4.0 (feature level 47).\n",
                      })
                      .exactOptional(),
                    tenor_api_key: z
                      .string()
                      .meta({
                        description:
                          "Present if `tenor` is present in `fetch_event_types`.\n\nTenor API keys are meant to be sent to the clients, see the\nexamples in the [Tenor Endpoints documentation](https://developers.google.com/tenor/guides/endpoints).\nPlease don't use our API key for an app unrelated to Zulip.\n\nDevelopers of clients are recommended to use their Zulip client string,\nlike `ZulipFlutter`, as the `client` in the Tenor API to differentiate\nacross clients as per the [Tenor Endpoints documentation](https://developers.google.com/tenor/guides/endpoints).\n\nDevelopers of clients should also read the\n[Tenor API TOS](https://developers.google.com/tenor/guides/api-terms).\n\n**Changes**: New in Zulip 12.0 (feature level 442).\n",
                      })
                      .exactOptional(),
                    klipy_api_key: z
                      .string()
                      .meta({
                        description:
                          "Present if `klipy` is present in `fetch_event_types`.\n\nKLIPY API keys are meant to be sent to the clients, see the\nbest practices in the [Migrate from Tenor documentation](https://docs.klipy.com/migrate-from-tenor/search#Best-practices).\nPlease don't use our API key for an app unrelated to Zulip.\n\n**Changes**: New in Zulip 12.0 (feature level 486).\n",
                      })
                      .exactOptional(),
                    devices: z
                      .record(
                        z.string(),
                        z
                          .strictObject({
                            push_key_id: z
                              .int()
                              .nullable()
                              .meta({
                                description:
                                  'ID to reference the encryption key used to encrypt\npush notifications sent to the device.\n',
                              })
                              .exactOptional(),
                            push_token_id: z
                              .string()
                              .nullable()
                              .meta({
                                description:
                                  'ID to reference the token provided by FCM/APNs to the device,\nwhich is registered to the push bouncer service.\n',
                              })
                              .exactOptional(),
                            pending_push_token_id: z
                              .string()
                              .nullable()
                              .meta({
                                description:
                                  'ID to reference the token provided by FCM/APNs to the device,\nwhose registration is in progress to the push bouncer service.\n',
                              })
                              .exactOptional(),
                            push_token_last_updated_timestamp: z
                              .int()
                              .nullable()
                              .meta({
                                description:
                                  'The UNIX timestamp for the last time when `pending_push_token_id`\nwas set to a new non-null value, in UTC seconds.\n',
                              })
                              .exactOptional(),
                            push_registration_error_code: z
                              .string()
                              .nullable()
                              .meta({
                                description:
                                  'If the push registration failed, a [Zulip API error\ncode](/api/rest-error-handling) indicating the type of\nfailure that occurred.\n\nThe following error codes have recommended client behavior:\n\n- `"INVALID_BOUNCER_PUBLIC_KEY"` - Inform the user to update app.\n- `"REQUEST_EXPIRED` - Retry with a fresh payload.\n',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              '`{device_id}`: Dictionary containing the details of\na device with the device ID as the key.\n',
                          }),
                      )
                      .meta({
                        description:
                          "Present if `device` is present in `fetch_event_types`.\n\nDictionary where each entry describes the user's logged-in devices,\nregistered using [`POST /register_client_device`](/api/register-client-device).\n\n**Changes**: New in Zulip 12.0 (feature level 468).\n",
                      })
                      .exactOptional(),
                    receives_typing_notifications: z
                      .boolean()
                      .meta({
                        description:
                          'Whether the user is configured to receive typing notifications from other\nusers. The server will only deliver typing notifications events to users who\nfor whom this is enabled.\n\n**Changes**: New in Zulip 9.0 (feature level 253). Previously, there were\nonly options to disable sending typing notifications.\n',
                      })
                      .exactOptional(),
                    realm_message_edit_history_visibility_policy: z
                      .string()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nWhat typesof message edit history are accessible to users via\n[message edit history](/help/view-a-messages-edit-history).\n\n- "all" = All edit history is visible.\n- "moves" = Only moves are visible.\n- "none" = No edit history is visible.\n\n**Changes**: New in Zulip 10.0 (feature level 358), replacing the previous\n`allow_edit_history` boolean setting; `true` corresponds to `all`,\nand `false` to `none`.\n',
                      })
                      .exactOptional(),
                    realm_allow_edit_history: z
                      .boolean()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nWhether this organization is configured to allow users to access\n[message edit history](/help/view-a-messages-edit-history).\n\nThe value of `realm_allow_edit_history` is set as `false` if the\n`realm_message_edit_history_visibility_policy` is configured as "None"\nand `true` if it is configured as "Moves only" or "All".\n\n**Changes**: Deprecated in Zulip 10.0 (feature level 358) and will be\nremoved in the future, as it is an inaccurate version\n`realm_message_edit_history_visibility_policy`, which replaces this field.\n',
                        deprecated: true,
                      })
                      .exactOptional(),
                    realm_can_add_custom_emoji_group: z
                      .intersection(
                        z
                          .any()
                          .meta({
                            description:
                              'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to add custom emoji in the organization.\n\n**Changes**: New in Zulip 10.0 (feature level 307). Previously, this\npermission was controlled by the enum `add_custom_emoji_policy`. Values\nwere 1=Members, 2=Admins, 3=Full members, 4=Moderators.\n\nBefore Zulip 5.0 (feature level 85), the `realm_add_emoji_by_admins_only`\nboolean setting controlled this permission; `true` corresponded to `Admins`,\nand `false` to `Everyone`.\n',
                          }),
                        GroupSettingValueSchema,
                      )
                      .exactOptional(),
                    realm_can_add_subscribers_group: z
                      .intersection(
                        z
                          .any()
                          .meta({
                            description:
                              'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to add subscribers to channels in the organization.\n\n**Changes**: New in Zulip 10.0 (feature level 341). Previously, this\npermission was controlled by the enum `invite_to_stream_policy`. Values\nwere 1=Members, 2=Admins, 3=Full members, 4=Moderators.\n',
                          }),
                        GroupSettingValueSchema,
                      )
                      .exactOptional(),
                    realm_can_delete_any_message_group: z
                      .intersection(
                        z
                          .any()
                          .meta({
                            description:
                              'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to delete any message in the organization.\n\nNote that a user must also be able to access the content of a message\nin order to delete it. See [channel permissions](/help/channel-permissions)\nfor information about content access for channel messages. For direct\nmessages, the user must have received or sent the direct message to\nhave content access.\n\n**Changes**: New in Zulip 10.0 (feature level 281). Previously, this\npermission was limited to administrators only and was uneditable.\n',
                          }),
                        GroupSettingValueSchema,
                      )
                      .exactOptional(),
                    realm_can_delete_own_message_group: z
                      .intersection(
                        z
                          .any()
                          .meta({
                            description:
                              'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to delete messages that they have sent in the\norganization.\n\n**Changes**: New in Zulip 10.0 (feature level 291). Previously, this\npermission was controlled by the enum `delete_own_message_policy`. Values\nwere 1=Members, 2=Admins, 3=Full members, 4=Moderators, 5=Everyone.\n\nBefore Zulip 5.0 (feature level 101), the `allow_message_deleting` boolean\nsetting controlled this permission; `true` corresponded to `Everyone`, and\n`false` to `Admins`.\n',
                          }),
                        GroupSettingValueSchema,
                      )
                      .exactOptional(),
                    realm_can_set_delete_message_policy_group: z
                      .intersection(
                        z
                          .any()
                          .meta({
                            description:
                              'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to change per-channel `can_delete_any_message_group`\nand `can_delete_own_message_group` permission settings. Note that the user\nmust be a member of both this group and the `can_administer_channel_group`\nof the channel whose message delete settings they want to change.\n\nOrganization administrators can always change these settings of\nevery channel.\n\n**Changes**: New in Zulip 11.0 (feature level 407).\n',
                          }),
                        GroupSettingValueSchema,
                      )
                      .exactOptional(),
                    realm_can_set_topics_policy_group: z
                      .intersection(
                        z
                          .any()
                          .meta({
                            description:
                              'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to change per-channel `topics_policy` setting. Note that\nthe user must be a member of both this group and the `can_administer_channel_group`\nof the channel whose `topics_policy` they want to change.\n\nOrganization administrators can always change the `topics_policy` setting of\nevery channel.\n\n**Changes**: New in Zulip 11.0 (feature level 392).\n',
                          }),
                        GroupSettingValueSchema,
                      )
                      .exactOptional(),
                    realm_can_invite_users_group: z
                      .intersection(
                        z
                          .any()
                          .meta({
                            description:
                              'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to send email invitations for inviting other users\nto the organization.\n\n**Changes**: New in Zulip 10.0 (feature level 321). Previously, this\npermission was controlled by the enum `invite_to_realm_policy`. Values\nwere 1=Members, 2=Admins, 3=Full members, 4=Moderators, 6=Nobody.\n\nBefore Zulip 4.0 (feature level 50), the `invite_by_admins_only` boolean\nsetting controlled this permission; `true` corresponded to `Admins`, and\n`false` to `Members`.\n',
                          }),
                        GroupSettingValueSchema,
                      )
                      .exactOptional(),
                    realm_can_mention_many_users_group: z
                      .intersection(
                        z
                          .any()
                          .meta({
                            description:
                              'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to use wildcard mentions in large channels.\n\nAll users will receive a warning/reminder when using mentions in large\nchannels, even when permitted to do so.\n\n**Changes**: New in Zulip 10.0 (feature level 352). Previously, this\npermission was controlled by the enum `wildcard_mention_policy`.\n',
                          }),
                        GroupSettingValueSchema,
                      )
                      .exactOptional(),
                    realm_can_move_messages_between_channels_group: z
                      .intersection(
                        z
                          .any()
                          .meta({
                            description:
                              'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to move messages from one channel to another\nin the organization.\n\n**Changes**: New in Zulip 10.0 (feature level 310). Previously, this\npermission was controlled by the enum `move_messages_between_streams_policy`.\nValues were 1=Members, 2=Admins, 3=Full members, 4=Moderators, 6=Nobody.\n\nIn Zulip 7.0 (feature level 159), `Nobody` was added as an option to\n`move_messages_between_streams_policy` enum.\n',
                          }),
                        GroupSettingValueSchema,
                      )
                      .exactOptional(),
                    realm_can_move_messages_between_topics_group: z
                      .intersection(
                        z
                          .any()
                          .meta({
                            description:
                              'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to move messages from one topic to another\nwithin a channel in the organization.\n\n**Changes**: New in Zulip 10.0 (feature level 316). Previously, this\npermission was controlled by the enum `edit_topic_policy`. Values were\n1=Members, 2=Admins, 3=Full members, 4=Moderators, 5=Everyone, 6=Nobody.\n\nIn Zulip 7.0 (feature level 159), `Nobody` was added as an option to\n`edit_topic_policy` enum.\n',
                          }),
                        GroupSettingValueSchema,
                      )
                      .exactOptional(),
                    realm_can_create_groups: z
                      .intersection(
                        GroupSettingValueSchema,
                        z
                          .any()
                          .meta({
                            description:
                              'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining\nthe set of users who have permission to create user\ngroups in this organization.\n\n**Changes**: New in Zulip 10.0 (feature level 299). Previously\n`realm_user_group_edit_policy` field used to control the\npermission to create user groups.\n',
                          }),
                      )
                      .exactOptional(),
                    realm_can_create_bots_group: z
                      .intersection(
                        GroupSettingValueSchema,
                        z
                          .any()
                          .meta({
                            description:
                              'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining\nthe set of users who have permission to create all types of bot users\nin the organization. See also `can_create_write_only_bots_group`.\n\n**Changes**: New in Zulip 10.0 (feature level 344). Previously, this\npermission was controlled by the enum `bot_creation_policy`. Values\nwere 1=Members, 2=Generic bots limited to administrators, 3=Administrators.\n',
                          }),
                      )
                      .exactOptional(),
                    realm_can_create_write_only_bots_group: z
                      .intersection(
                        GroupSettingValueSchema,
                        z
                          .any()
                          .meta({
                            description:
                              'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining\nthe set of users who have permission to create bot users that\ncan only send messages in the organization, i.e. incoming webhooks,\nin addition to the users who are present in `can_create_bots_group`.\n\n**Changes**: New in Zulip 10.0 (feature level 344). Previously, this\npermission was controlled by the enum `bot_creation_policy`. Values\nwere 1=Members, 2=Generic bots limited to administrators, 3=Administrators.\n',
                          }),
                      )
                      .exactOptional(),
                    realm_can_manage_all_groups: z
                      .intersection(
                        GroupSettingValueSchema,
                        z
                          .any()
                          .meta({
                            description:
                              'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values)\ndefining the set of users who have permission to\nadminister all existing groups in this organization.\n\n**Changes**: Prior to Zulip 10.0 (feature level 305), only users who\nwere a member of the group or had the moderator role or above could\nexercise the permission on a given group.\n\nNew in Zulip 10.0 (feature level 299). Previously the\n`user_group_edit_policy` field controlled the permission\nto manage user groups. Valid values were as follows:\n\n- 1 = All members can create and edit user groups\n- 2 = Only organization administrators can create and edit\n  user groups\n- 3 = Only [full members][calc-full-member] can create and\n  edit user groups.\n- 4 = Only organization administrators and moderators can\n  create and edit user groups.\n\n[calc-full-member]: /api/roles-and-permissions#determining-if-a-user-is-a-full-member\n',
                          }),
                      )
                      .exactOptional(),
                    realm_can_manage_billing_group: z
                      .intersection(
                        GroupSettingValueSchema,
                        z
                          .any()
                          .meta({
                            description:
                              'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to manage plans and billing in the organization.\n\n**Changes**: New in Zulip 10.0 (feature level 363). Previously, only owners\nand users with `is_billing_admin` property set to `true` were allowed to\nmanage plans and billing.\n',
                          }),
                      )
                      .exactOptional(),
                    realm_can_create_public_channel_group: z
                      .intersection(
                        GroupSettingValueSchema,
                        z
                          .any()
                          .meta({
                            description:
                              'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining\nthe set of users who have permission to create public\nchannels in this organization.\n\n**Changes**: New in Zulip 9.0 (feature level 264). Previously\n`realm_create_public_stream_policy` field used to control the\npermission to create public channels.\n',
                          }),
                      )
                      .exactOptional(),
                    realm_can_create_private_channel_group: z
                      .intersection(
                        GroupSettingValueSchema,
                        z
                          .any()
                          .meta({
                            description:
                              'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining\nthe set of users who have permission to create private\nchannels in this organization.\n\n**Changes**: New in Zulip 9.0 (feature level 266). Previously\n`realm_create_private_stream_policy` field used to control the\npermission to create private channels.\n',
                          }),
                      )
                      .exactOptional(),
                    realm_can_create_web_public_channel_group: z
                      .intersection(
                        GroupSettingValueSchema,
                        z
                          .any()
                          .meta({
                            description:
                              'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining\nthe set of users who have permission to create web-public\nchannels in this organization.\n\nHas no effect and should not be displayed in settings UI\nunless the Zulip server has the `WEB_PUBLIC_STREAMS_ENABLED`\nserver-level setting enabled and the organization has enabled\nthe `enable_spectator_access` realm setting.\n\n**Changes**: New in Zulip 10.0 (feature level 280). Previously\n`realm_create_web_public_stream_policy` field used to control\nthe permission to create web-public channels.\n',
                          }),
                      )
                      .exactOptional(),
                    realm_can_resolve_topics_group: z
                      .intersection(
                        z
                          .any()
                          .meta({
                            description:
                              'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining\nthe set of users who have permission to [resolve topics](/help/resolve-a-topic)\nin the organization.\n\n**Changes**: New in Zulip 10.0 (feature level 367). Previously, permission\nto resolve topics was controlled by the more general\n`can_move_messages_between_topics_group permission for moving messages`.\n',
                          }),
                        GroupSettingValueSchema,
                      )
                      .exactOptional(),
                    realm_create_public_stream_policy: z
                      .int()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nA deprecated representation of a superset of the users who\nhave permission to create public channels in the organization,\navailable for backwards-compatibility. Clients should use\n`can_create_public_channel_group` instead.\n\nIt is an enum with the following possible values, corresponding\nto roles/system groups:\n\n- 1 = Members only\n- 2 = Admins only\n- 3 = [Full members][calc-full-member] only\n- 4 = Admins and moderators only\n\n**Changes**: Deprecated in Zulip 9.0 (feature level 264) and\nreplaced by `realm_can_create_public_channel_group`, which\nsupports finer resolution of configurations, resulting in this\nproperty being inaccurate following that transition.\n\nBefore Zulip 5.0 (feature level 102), permission to create\nchannels was controlled by the `realm_create_stream_policy` setting.\n\n[permission-level]: /api/roles-and-permissions#permission-levels\n[calc-full-member]: /api/roles-and-permissions#determining-if-a-user-is-a-full-member\n',
                        deprecated: true,
                      })
                      .exactOptional(),
                    realm_create_private_stream_policy: z
                      .int()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nA deprecated representation of a superset of the users who\nhave permission to create private channels in the organization,\navailable for backwards-compatibility. Clients should use\n`can_create_private_channel_group` instead.\n\nIt is an enum with the following possible values, corresponding\nto roles/system groups:\n\n- 1 = Members only\n- 2 = Admins only\n- 3 = [Full members][calc-full-member] only\n- 4 = Admins and moderators only\n\n**Changes**: Deprecated in Zulip 9.0 (feature level 266) and\nreplaced by `realm_can_create_private_channel_group`, which\nsupports finer resolution of configurations, resulting in this\nproperty being inaccurate following that transition.\n\n**Changes**: Before Zulip 5.0 (feature level 102), permission to\ncreate channels was controlled by the `realm_create_stream_policy` setting.\n\n[permission-level]: /api/roles-and-permissions#permission-levels\n[calc-full-member]: /api/roles-and-permissions#determining-if-a-user-is-a-full-member\n',
                        deprecated: true,
                      })
                      .exactOptional(),
                    realm_create_web_public_stream_policy: z
                      .int()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nA deprecated representation of a superset of the users who\nhave permission to create web-public channels in the\norganization, available for backwards-compatibility. Clients\nshould use `can_create_web_public_channel_group` instead.\n\nIt is an enum with the following possible values, corresponding\nto roles/system groups:\n\n- 2 = Admins only\n- 4 = Admins and moderators only\n- 6 = Nobody\n- 7 = Owners only\n\n**Changes**: Deprecated in Zulip 10.0 (feature level 280) and\nreplaced by `realm_can_create_web_public_channel_group`, which\nsupports finer resolution of configurations, resulting in this\nproperty being inaccurate following that transition.\n\n**Changes**: Added in Zulip 5.0 (feature level 103).\n\n[permission-level]: /api/roles-and-permissions#permission-levels\n',
                        deprecated: true,
                      })
                      .exactOptional(),
                    realm_wildcard_mention_policy: z
                      .int()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nA deprecated representation of a superset of the users who\nhave permission to use wildcard mentions in large channels,\navailable for backwards-compatibility. Clients should use\n`can_mention_many_users_group` instead.\n\nIt is an enum with the following possible values, corresponding\nto roles/system groups:\n\n- 1 = Any user can use wildcard mentions in large channels.\n- 2 = Only members can use wildcard mentions in large channels.\n- 3 = Only [full members][calc-full-member] can use wildcard mentions in large channels.\n- 5 = Only organization administrators can use wildcard mentions in large channels.\n- 6 = Nobody can use wildcard mentions in large channels.\n- 7 = Only organization administrators and moderators can use wildcard mentions in large channels.\n\nAll users will receive a warning/reminder when using\nmentions in large channels, even when permitted to do so.\n\n**Changes**: Deprecated in Zulip 10.0 (feature level 352) and\nreplaced by `realm_can_mention_many_users_group`, which\nsupports finer resolution of configurations, resulting in this\nproperty being inaccurate following that transition.\n\nChannel administrators option removed in Zulip 6.0 (feature level 133).\n\nModerators option added in Zulip 4.0 (feature level 62).\n\nNew in Zulip 4.0 (feature level 33).\n\n[permission-level]: /api/roles-and-permissions#permission-levels\n[calc-full-member]: /api/roles-and-permissions#determining-if-a-user-is-a-full-member\n',
                        deprecated: true,
                      })
                      .exactOptional(),
                    realm_default_language: z
                      .string()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nThe [organization language][org-lang] for automated messages and invitation emails.\n\n[org-lang]: /help/configure-organization-language\n',
                      })
                      .exactOptional(),
                    realm_welcome_message_custom_text: z
                      .string()
                      .meta({
                        description:
                          "Present if `realm` is present in `fetch_event_types`.\n\nThis organization's configured custom message for Welcome Bot\nto send to new user accounts, in Zulip Markdown format.\n\n**Changes**: New in Zulip 11.0 (feature level 416).\n",
                      })
                      .exactOptional(),
                    realm_description: z
                      .string()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nThe description of the organization, used on login and registration pages.\n',
                      })
                      .exactOptional(),
                    realm_digest_emails_enabled: z
                      .boolean()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nWhether the organization has enabled [weekly digest emails](/help/digest-emails).\n',
                      })
                      .exactOptional(),
                    realm_disallow_disposable_email_addresses: z
                      .boolean()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nWhether the organization disallows disposable email\naddresses.\n',
                      })
                      .exactOptional(),
                    realm_email_changes_disabled: z
                      .boolean()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nWhether users are allowed to change their own email address in this\norganization. This is typically disabled for organizations that\nsynchronize accounts from LDAP or a similar corporate database.\n',
                      })
                      .exactOptional(),
                    realm_invite_required: z
                      .boolean()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nWhether an invitation is required to join this organization.\n',
                      })
                      .exactOptional(),
                    realm_create_multiuse_invite_group: z
                      .intersection(
                        GroupSettingValueSchema,
                        z
                          .any()
                          .meta({
                            description:
                              'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining the\nset of users who are allowed to create [reusable invitation\nlinks](/help/invite-new-users#create-a-reusable-invitation-link)\nto the organization.\n\n**Changes**: Prior to Zulip 10.0 (feature level 314), this value used\nto be of type integer and did not accept anonymous user groups.\n\nNew in Zulip 8.0 (feature level 209).\n',
                          }),
                      )
                      .exactOptional(),
                    realm_media_preview_size: z
                      .union([z.literal(100), z.literal(150), z.literal(200)])
                      .meta({
                        description:
                          "Present if `realm` is present in `fetch_event_types`.\n\nThe organization's policy for the size of image and video\nthumbnails in messages, expressed as a percentage of the\ndefault height. Currently, only certain values are permitted.\n\n- `100`: 100% height (the default).\n- `150`: 150% height.\n- `200`: 200% height.\n\n**Changes**: New in Zulip 12.0 (feature level 469).\n",
                      })
                      .exactOptional(),
                    realm_inline_image_preview: z
                      .boolean()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nWhether this organization has been configured to enable\n[previews of linked images](/help/image-video-and-website-previews).\n',
                      })
                      .exactOptional(),
                    realm_inline_url_embed_preview: z
                      .boolean()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nWhether this organization has been configured to enable\n[previews of linked websites](/help/image-video-and-website-previews).\n',
                      })
                      .exactOptional(),
                    realm_topics_policy: z
                      .enum(['allow_empty_topic', 'disable_empty_topic'])
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nThe organization\'s default policy for sending channel messages to the\n[empty "general chat" topic](/help/require-topics).\n\n- `"allow_empty_topic"`: Channel messages can be sent to the empty topic.\n- `"disable_empty_topic"`: Channel messages cannot be sent to the empty topic.\n\n**Changes**: New in Zulip 11.0 (feature level 392). Previously, this was\ncontrolled by the boolean `realm_mandatory_topics` setting, which is now\ndeprecated.\n',
                      })
                      .exactOptional(),
                    realm_mandatory_topics: z
                      .boolean()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nWhether [topics are required](/help/require-topics) for messages in this\norganization.\n\n**Changes**: Deprecated in Zulip 11.0 (feature level 392). This is now\ncontrolled by the realm `topics_policy` setting.\n',
                        deprecated: true,
                      })
                      .exactOptional(),
                    realm_message_retention_days: z
                      .int()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nThe default [message retention policy](/help/message-retention-policy)\nfor this organization. It can have one special value:\n\n- `-1` denoting that the messages will be retained forever for this realm, by default.\n\n**Changes**: Prior to Zulip 3.0 (feature level 22), no limit was\nencoded as `null` instead of `-1`. Clients can correctly handle all\nserver versions by treating both `-1` and `null` as indicating\nunlimited message retention.\n',
                      })
                      .exactOptional(),
                    realm_name: z
                      .string()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nThe name of the organization, used in login pages etc.\n',
                      })
                      .exactOptional(),
                    realm_require_e2ee_push_notifications: z
                      .boolean()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nWhether this realm is configured to disallow sending mobile\npush notifications through the legacy mobile push\nnotifications APIs. The new API uses end-to-end encryption\nto protect message content and metadata from being\naccessible to the push bouncer service, APNs, and FCM.\nClients that support the new E2EE API will use it\nautomatically regardless of this setting.\n\nIf `true`, legacy mobile push notifications will not be\nsent. Only updated version of clients (which support E2EE\npush notifications) will receive push notifications.\n\n**Changes**: In Zulip 12.1 (feature levels 500-501, and 504+), this\nsetting now completely disables legacy push notifications\nrather than sending them with redacted content.\n\nNew in Zulip 11.0 (feature level 409). Previously,\nthis behavior was available only via the\n`PUSH_NOTIFICATION_REDACT_CONTENT` global server setting.\n',
                      })
                      .exactOptional(),
                    realm_require_unique_names: z
                      .boolean()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nIndicates whether the organization is configured to require users\nto have unique full names. If true, the server will reject attempts\nto create a new user, or change the name of an existing user, where\ndoing so would lead to two users whose names are identical modulo\ncase and unicode normalization.\n\n**Changes**: New in Zulip 9.0 (feature level 246). Previously, the Zulip\nserver could not be configured to enforce unique names.\n',
                      })
                      .exactOptional(),
                    realm_name_changes_disabled: z
                      .boolean()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nIndicates whether users are\n[allowed to change](/help/restrict-name-and-email-changes) their name\nvia the Zulip UI in this organization. Typically disabled\nin organizations syncing this type of account information from\nan external user database like LDAP.\n',
                      })
                      .exactOptional(),
                    realm_avatar_changes_disabled: z
                      .boolean()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nIndicates whether users are\n[allowed to change](/help/restrict-name-and-email-changes) their avatar\nvia the Zulip UI in this organization. Typically disabled\nin organizations syncing this type of account information from\nan external user database like LDAP.\n',
                      })
                      .exactOptional(),
                    realm_emails_restricted_to_domains: z
                      .boolean()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nWhether [new users joining](/help/restrict-account-creation#configuring-email-domain-restrictions)\nthis organization are required to have an email\naddress in one of the `realm_domains` configured for the organization.\n',
                      })
                      .exactOptional(),
                    realm_send_channel_events_messages: z
                      .boolean()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nIndicates whether channel event messages are sent in this organization.\n\n**Changes**: New in Zulip 12.0 (feature level 434). Previously,\nchannel events were sent unconditionally.\n',
                      })
                      .exactOptional(),
                    realm_send_welcome_emails: z
                      .boolean()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nWhether or not this organization is configured to send the standard Zulip\n[welcome emails](/help/disable-welcome-emails) to new users joining the organization.\n',
                      })
                      .exactOptional(),
                    realm_message_content_allowed_in_email_notifications: z
                      .boolean()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nWhether notification emails in this organization are allowed to\ncontain Zulip the message content, or simply indicate that a new\nmessage was sent.\n',
                      })
                      .exactOptional(),
                    realm_enable_spectator_access: z
                      .boolean()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nWhether web-public channels and related anonymous access APIs/features\nare enabled in this organization.\n\nCan only be enabled if the `WEB_PUBLIC_STREAMS_ENABLED`\n[server setting][server-settings] is enabled on the Zulip\nserver. See also the `can_create_web_public_channel_group` realm\nsetting.\n\n**Changes**: New in Zulip 5.0 (feature level 109).\n\n[server-settings]: https://zulip.readthedocs.io/en/stable/production/settings.html\n',
                      })
                      .exactOptional(),
                    realm_want_advertise_in_communities_directory: z
                      .boolean()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nWhether the organization has given permission to be advertised in the\nZulip [communities directory](/help/communities-directory).\n\nUseful only to clients supporting changing this setting for the\norganization.\n\nGiving permission via this setting does not guarantee that an\norganization will be listed in the Zulip communities directory.\n\n**Changes**: New in Zulip 6.0 (feature level 129).\n',
                      })
                      .exactOptional(),
                    realm_video_chat_provider: z
                      .int()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nThe configured [video call provider](/help/configure-call-provider) for the\norganization.\n\n- 0 = None\n- 1 = Jitsi Meet\n- 3 = Zoom (User OAuth integration)\n- 4 = BigBlueButton\n- 5 = Zoom (Server to Server OAuth integration)\n- 6 = Constructor Groups\n- 7 = Nextcloud Talk\n- 8 = Webex (User OAuth integration)\n- 9 = Google Meet (User OAuth integration)\n\nNote that only one of the [Zoom integrations][zoom-video-calls] can\nbe configured on a Zulip server.\n\nOnly the configured video call provider will successfully create calls\neven if other [call integrations][video-calls-production] are configured\non the server.\n\n**Changes**: In Zulip 13.0 (feature level 514), added the\nGoogle Meet option.\n\nIn Zulip 12.0 (feature level 493), added the\nWebex OAuth option.\n\nIn Zulip 12.0 (feature level 465), added the\nNextcloud Talk option.\n\nIn Zulip 12.0 (feature level 460), added the\nConstructor Groups option.\n\nIn Zulip 10.0 (feature level 353), added the Zoom Server\nto Server OAuth option.\n\nIn Zulip 3.0 (feature level 1), added the None option\nto disable video call UI.\n\n[zoom-video-calls]: https://zulip.readthedocs.io/en/latest/production/video-calls.html#zoom\n[video-calls-production]: https://zulip.readthedocs.io/en/latest/production/video-calls.html\n',
                      })
                      .exactOptional(),
                    realm_jitsi_server_url: z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          "Present if `realm` is present in `fetch_event_types`.\n\nThe URL of the custom Jitsi Meet server configured in this organization's\nsettings.\n\n`null`, the default, means that the organization is using the server-level\nconfiguration, `server_jitsi_server_url`. A correct client supporting only\nthe modern API should use `realm_jitsi_server_url ?? server_jitsi_server_url`\nto create calls.\n\n**Changes**: New in Zulip 8.0 (feature level 212). Previously, this was only\navailable as a server-level configuration, which was available via the\n`jitsi_server_url` field.\n",
                      })
                      .exactOptional(),
                    realm_gif_rating_policy: z
                      .int()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nMaximum rating of the GIFs that will be retrieved by the\nGIPHY and Tenor integrations in this organization.\n\n**Changes**: Before Zulip 12.0 (feature level 453), this was called\n`realm_giphy_rating`.\n\n**Changes**: Before Zulip 12.0 (feature level 442), this was only used by\nthe Giphy integration.\n\nNew in Zulip 4.0 (feature level 55).\n',
                      })
                      .exactOptional(),
                    realm_waiting_period_threshold: z
                      .int()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nMembers whose accounts have been created at least this many days ago\nwill be treated as [full members][calc-full-member]\nfor the purpose of settings that restrict access to new members.\n\n[calc-full-member]: /api/roles-and-permissions#determining-if-a-user-is-a-full-member\n',
                      })
                      .exactOptional(),
                    realm_digest_weekday: z
                      .int()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nThe day of the week when the organization will send\nits weekly digest email to inactive users.\n',
                      })
                      .exactOptional(),
                    realm_direct_message_initiator_group: z
                      .intersection(
                        z
                          .any()
                          .meta({
                            description:
                              'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to start a new direct message conversation\ninvolving other non-bot users. Users who are outside this group and attempt\nto send the first direct message to a given collection of recipient users\nwill receive an error, unless all other recipients are bots or the sender.\n\n**Changes**: New in Zulip 9.0 (feature level 270).\n\nPreviously, access to send direct messages was controlled by the\n`private_message_policy` realm setting, which supported values of\n1 (enabled) and 2 (disabled).\n',
                          }),
                        GroupSettingValueSchema,
                      )
                      .exactOptional(),
                    realm_direct_message_permission_group: z
                      .intersection(
                        z
                          .any()
                          .meta({
                            description:
                              'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining the set of\nusers who have permission to fully use direct messages. Users outside\nthis group can only send direct messages to conversations where all the\nrecipients are in this group, are bots, or are the sender, ensuring that\nevery direct message conversation will be visible to at least one user in\nthis group.\n\n**Changes**: New in Zulip 9.0 (feature level 270).\n\nPreviously, access to send direct messages was controlled by the\n`private_message_policy` realm setting, which supported values of\n1 (enabled) and 2 (disabled).\n',
                          }),
                        GroupSettingValueSchema,
                      )
                      .exactOptional(),
                    realm_default_code_block_language: z
                      .string()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nThe default pygments language code to be used for code blocks in this\norganization. If an empty string, no default has been set.\n\n**Changes**: Prior to Zulip 8.0 (feature level 195), a server bug meant\nthat both `null` and an empty string could represent that no default was\nset for this realm setting. Clients supporting older server versions\nshould treat either value (`null` or `""`) as no default being set.\n',
                      })
                      .exactOptional(),
                    realm_message_content_delete_limit_seconds: z
                      .int()
                      .nullable()
                      .meta({
                        description:
                          "Present if `realm` is present in `fetch_event_types`.\n\nMessages sent more than this many seconds ago cannot be deleted\nwith this organization's\n[message deletion policy](/help/restrict-message-editing-and-deletion).\n\nWill not be 0. A `null` value means no limit: messages can be deleted\nregardless of how long ago they were sent.\n\n**Changes**: No limit was represented using the\nspecial value `0` before Zulip 5.0 (feature level 100).\n",
                      })
                      .exactOptional(),
                    realm_authentication_methods: z
                      .record(z.string(), RealmAuthenticationMethodSchema)
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nDictionary of authentication method keys mapped to dictionaries that\ndescribe the properties of the named authentication method for the\norganization - its enabled status and availability for use by the\norganization.\n\nClients should use this to implement server-settings UI to change which\nmethods are enabled for the organization. For authentication UI itself,\nclients should use the pre-authentication metadata returned by\n[`GET /server_settings`](/api/get-server-settings).\n\n**Changes**: In Zulip 9.0 (feature level 241), the values in this\ndictionary were changed. Previously, the values were a simple boolean\nindicating whether the backend is enabled or not.\n',
                      })
                      .exactOptional(),
                    realm_allow_message_editing: z
                      .boolean()
                      .meta({
                        description:
                          "Present if `realm` is present in `fetch_event_types`.\n\nWhether this organization's [message edit policy][config-message-editing]\nallows editing the content of messages.\n\nSee [`PATCH /messages/{message_id}`](/api/update-message) for details and\nhistory of how message editing permissions work.\n\n[config-message-editing]: /help/restrict-message-editing-and-deletion\n",
                      })
                      .exactOptional(),
                    realm_message_content_edit_limit_seconds: z
                      .int()
                      .nullable()
                      .meta({
                        description:
                          "Present if `realm` is present in `fetch_event_types`.\n\nMessages sent more than this many seconds ago cannot be edited\nwith this organization's\n[message edit policy](/help/restrict-message-editing-and-deletion).\n\nWill not be `0`. A `null` value means no limit, so messages can be edited\nregardless of how long ago they were sent.\n\nSee [`PATCH /messages/{message_id}`](/api/update-message) for details and\nhistory of how message editing permissions work.\n\n**Changes**: Before Zulip 6.0 (feature level 138), no limit was\nrepresented using the special value `0`.\n",
                      })
                      .exactOptional(),
                    realm_move_messages_within_stream_limit_seconds: z
                      .int()
                      .nullable()
                      .meta({
                        description:
                          "Present if `realm` is present in `fetch_event_types`.\n\nMessages sent more than this many seconds ago cannot be moved within a\nchannel to another topic by users who have permission to do so based on this\norganization's [topic edit policy](/help/restrict-moving-messages). This\nsetting does not affect moderators and administrators.\n\nWill not be `0`. A `null` value means no limit, so message topics can be\nedited regardless of how long ago they were sent.\n\nSee [`PATCH /messages/{message_id}`](/api/update-message) for details and\nhistory of how message editing permissions work.\n\n**Changes**: New in Zulip 7.0 (feature level 162). Previously, this time\nlimit was always 72 hours for users who were not administrators or\nmoderators.\n",
                      })
                      .exactOptional(),
                    realm_move_messages_between_streams_limit_seconds: z
                      .int()
                      .nullable()
                      .meta({
                        description:
                          "Present if `realm` is present in `fetch_event_types`.\n\nMessages sent more than this many seconds ago cannot be moved between\nchannels by users who have permission to do so based on this organization's\n[message move policy](/help/restrict-moving-messages). This setting does\nnot affect moderators and administrators.\n\nWill not be `0`. A `null` value means no limit, so messages can be moved\nregardless of how long ago they were sent.\n\nSee [`PATCH /messages/{message_id}`](/api/update-message) for details and\nhistory of how message editing permissions work.\n\n**Changes**: New in Zulip 7.0 (feature level 162). Previously, there was\nno time limit for moving messages between channels for users with permission\nto do so.\n",
                      })
                      .exactOptional(),
                    realm_enable_read_receipts: z
                      .boolean()
                      .meta({
                        description:
                          "Present if `realm` is present in `fetch_event_types`.\n\nWhether read receipts is enabled in the organization or not.\n\nIf disabled, read receipt data will be unavailable to clients, regardless\nof individual users' personal read receipt settings. See also the\n`send_read_receipts` setting within `realm_user_settings_defaults`.\n\n**Changes**: New in Zulip 6.0 (feature level 137).\n",
                      })
                      .exactOptional(),
                    realm_icon_url: z
                      .string()
                      .meta({
                        description:
                          "Present if `realm` is present in `fetch_event_types`.\n\nThe URL of the organization's [profile icon](/help/create-your-organization-profile).\n",
                      })
                      .exactOptional(),
                    realm_icon_source: z
                      .string()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nString indicating whether the organization\'s\n[profile icon](/help/create-your-organization-profile) was uploaded\nby a user or is the default. Useful for UI allowing editing the organization\'s icon.\n\n- "G" means generated by Gravatar (the default).\n- "U" means uploaded by an organization administrator.\n',
                      })
                      .exactOptional(),
                    realm_workplace_users_group: z
                      .intersection(
                        GroupSettingValueSchema,
                        z
                          .any()
                          .meta({
                            description:
                              'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining the set of\nusers who will be considered as workplace users for billing.\n\n**Changes**: New in Zulip 12.0 (feature level 477).\n',
                          }),
                      )
                      .exactOptional(),
                    max_icon_file_size_mib: z
                      .int()
                      .meta({
                        description:
                          "Present if `realm` is present in `fetch_event_types`.\n\nThe maximum file size allowed for the organization's\nicon. Useful for UI allowing editing the organization's icon.\n\n**Changes**: New in Zulip 5.0 (feature level 72). Previously,\nthis was called `max_icon_file_size`.\n",
                      })
                      .exactOptional(),
                    realm_logo_url: z
                      .string()
                      .meta({
                        description:
                          "Present if `realm` is present in `fetch_event_types`.\n\nThe URL of the organization's wide logo configured in the\n[organization profile](/help/create-your-organization-profile).\n",
                      })
                      .exactOptional(),
                    realm_logo_source: z
                      .string()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nString indicating whether the organization\'s\n[profile wide logo](/help/create-your-organization-profile) was uploaded\nby a user or is the default. Useful for UI allowing editing the\norganization\'s wide logo.\n\n- "D" means the logo is the default Zulip logo.\n- "U" means uploaded by an organization administrator.\n',
                      })
                      .exactOptional(),
                    realm_night_logo_url: z
                      .string()
                      .meta({
                        description:
                          "Present if `realm` is present in `fetch_event_types`.\n\nThe URL of the organization's dark theme wide-format logo configured in the\n[organization profile](/help/create-your-organization-profile).\n",
                      })
                      .exactOptional(),
                    realm_night_logo_source: z
                      .string()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nString indicating whether the organization\'s dark theme\n[profile wide logo](/help/create-your-organization-profile) was uploaded\nby a user or is the default. Useful for UI allowing editing the\norganization\'s wide logo.\n\n- "D" means the logo is the default Zulip logo.\n- "U" means uploaded by an organization administrator.\n',
                      })
                      .exactOptional(),
                    max_logo_file_size_mib: z
                      .int()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nThe maximum file size allowed for the uploaded organization logos.\n\n**Changes**: New in Zulip 5.0 (feature level 72). Previously,\nthis was called `max_logo_file_size`.\n',
                      })
                      .exactOptional(),
                    realm_bot_domain: z
                      .string()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nThe fake email domain that will be used for new bots created this\norganization. Useful for UI for creating bots.\n',
                      })
                      .exactOptional(),
                    realm_uri: z
                      .string()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nThe URL for the organization. Alias of `realm_url`.\n\n**Changes**: Deprecated in Zulip 9.0 (feature level 257). The term\n"URI" is deprecated in [web standards](https://url.spec.whatwg.org/#goals).\n',
                        deprecated: true,
                      })
                      .exactOptional(),
                    realm_url: z
                      .string()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nThe URL for the organization.\n\n**Changes**: New in Zulip 9.0 (feature level 257), replacing the\ndeprecated `realm_uri`.\n',
                      })
                      .exactOptional(),
                    realm_uuid: z
                      .string()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nA unique identifier for the organization, expected to be stable\neven if the organization migrates between hosting environments.\n\nUsed as the salt for Jdenticon avatars; Clients that prefer to compute\nJdenticon avatars may use `{realm_uuid}:{user_id}` as the Jdenticon key.\n\n**Changes**: New in Zulip 12.0 (feature level 466).\n',
                      })
                      .exactOptional(),
                    realm_available_video_chat_providers: z
                      .record(
                        z.string(),
                        z
                          .strictObject({
                            name: z
                              .string()
                              .meta({ description: 'The name of the video call provider.\n' })
                              .exactOptional(),
                            id: z
                              .int()
                              .meta({ description: 'The ID of the video call provider.\n' })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              '`{provider_name}`: Dictionary containing the details of the\nvideo call provider with the name of the chat provider as\nthe key.\n',
                          }),
                      )
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nDictionary where each entry describes a supported [video call\nprovider](/help/configure-call-provider) that is configured on this\nserver and could be selected by an organization administrator.\n\nUseful for administrative settings UI that allows changing the realm\nsetting `video_chat_provider`.\n',
                      })
                      .exactOptional(),
                    realm_presence_disabled: z
                      .boolean()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nWhether online presence of other users is shown in this\norganization.\n',
                      })
                      .exactOptional(),
                    settings_send_digest_emails: z
                      .boolean()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nWhether this Zulip server is configured to allow organizations to\nenable [digest emails](/help/digest-emails).\n\nRelevant for administrative settings UI that can change the digest\nemail settings.\n',
                      })
                      .exactOptional(),
                    realm_email_auth_enabled: z
                      .boolean()
                      .meta({
                        description:
                          "Present if `realm` is present in `fetch_event_types`.\n\nWhether the organization has enabled Zulip's default email and password\nauthentication feature. Determines whether Zulip stores a password\nfor the user and clients should offer any UI for changing the user's\nZulip password.\n",
                      })
                      .exactOptional(),
                    realm_password_auth_enabled: z
                      .boolean()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nWhether the organization allows any sort of password-based\nauthentication (whether via EmailAuthBackend or LDAP passwords).\n\nDetermines whether a client might ever need to display a password prompt\n(clients will primarily look at this attribute in [server_settings](/api/get-server-settings)\nbefore presenting a login page).\n',
                      })
                      .exactOptional(),
                    realm_push_notifications_enabled: z
                      .boolean()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nWhether push notifications are enabled for this organization. Typically\n`true` for Zulip Cloud and self-hosted realms that have a valid\nregistration for the [Mobile push notifications\nservice](https://zulip.readthedocs.io/en/latest/production/mobile-push-notifications.html),\nand `false` for self-hosted servers that do not.\n\n**Changes**: Before Zulip 8.0 (feature level 231), this incorrectly was\n`true` for servers that were partly configured to use the Mobile Push\nNotifications Service but not properly registered.\n',
                      })
                      .exactOptional(),
                    realm_push_notifications_enabled_end_timestamp: z
                      .int()
                      .nullable()
                      .meta({
                        description:
                          "Present if `realm` is present in `fetch_event_types`.\n\nIf the server expects the realm's push notifications access to end at a\ndefinite time in the future, the UNIX timestamp (UTC) at which this is\nexpected to happen. Mobile clients should use this field to display warnings\nto users when the indicated timestamp is near.\n\n**Changes**: New in Zulip 8.0 (feature level 231).\n",
                      })
                      .exactOptional(),
                    realm_upload_quota_mib: z
                      .int()
                      .nullable()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nThe total quota for uploaded files in this organization.\n\nClients are not responsible for checking this quota; it is included\nin the API only for display purposes.\n\nIf `null`, there is no limit.\n\n**Changes**: Before Zulip 9.0 (feature level 251), this field\nwas incorrectly measured in bytes, not MiB.\n\nNew in Zulip 5.0 (feature level 72). Previously,\nthis was called `realm_upload_quota`.\n',
                      })
                      .exactOptional(),
                    realm_org_type: z
                      .int()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nThe [organization type](/help/organization-type) for the realm.\nUseful only to clients supporting changing this setting for the\norganization, or clients implementing onboarding content or\nother features that varies with organization type.\n\n- 0 = Unspecified\n- 10 = Business\n- 20 = Open-source project\n- 30 = Education (non-profit)\n- 35 = Education (for-profit)\n- 40 = Research\n- 50 = Event or conference\n- 60 = Non-profit (registered)\n- 70 = Government\n- 80 = Political group\n- 90 = Community\n- 100 = Personal\n- 1000 = Other\n\n**Changes**: New in Zulip 6.0 (feature level 128).\n',
                      })
                      .exactOptional(),
                    realm_owner_full_content_access: z
                      .boolean()
                      .meta({
                        description:
                          "Present if `realm` is present in `fetch_event_types`.\n\nWhether the organization's security model allows owners to access\nall private content in this organization.\n\nNote that this security model configuration can only be changed\nvia a command-line management command.\n\n**Changes**: New in Zulip 12.0 (feature level 438).\n",
                      })
                      .exactOptional(),
                    realm_plan_type: z
                      .int()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nThe plan type of the organization.\n\n- 1 = Self-hosted organization (SELF_HOSTED)\n- 2 = Zulip Cloud free plan (LIMITED)\n- 3 = Zulip Cloud Standard plan (STANDARD)\n- 4 = Zulip Cloud Standard plan, sponsored for free (STANDARD_FREE)\n',
                      })
                      .exactOptional(),
                    realm_enable_guest_user_dm_warning: z
                      .boolean()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nWhether clients should show a warning when a user is composing\na DM to a guest user in this organization.\n\n**Changes**: New in Zulip 10.0 (feature level 348).\n',
                      })
                      .exactOptional(),
                    realm_enable_guest_user_indicator: z
                      .boolean()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nWhether clients should display "(guest)" after the names of\nguest users to prominently highlight their status.\n\n**Changes**: New in Zulip 8.0 (feature level 216).\n',
                      })
                      .exactOptional(),
                    realm_can_access_all_users_group: z
                      .intersection(
                        GroupSettingValueSchema,
                        z
                          .any()
                          .meta({
                            description:
                              'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining the\nset of users who are allowed to access all users in the\norganization.\n\n**Changes**: Prior to Zulip 10.0 (feature level 314), this value used\nto be of type integer and did not accept anonymous user groups.\n\nNew in Zulip 8.0 (feature level 225).\n',
                          }),
                      )
                      .exactOptional(),
                    realm_can_summarize_topics_group: z
                      .intersection(
                        GroupSettingValueSchema,
                        z
                          .any()
                          .meta({
                            description:
                              'Present if `realm` is present in `fetch_event_types`.\n\nA [group-setting value](/api/group-setting-values) defining the\nset of users who are allowed to use AI summarization.\n\n**Changes**: New in Zulip 10.0 (feature level 350).\n',
                          }),
                      )
                      .exactOptional(),
                    zulip_plan_is_not_limited: z
                      .boolean()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nWhether the organization is using a limited (Zulip Cloud Free) plan.\n',
                      })
                      .exactOptional(),
                    upgrade_text_for_wide_organization_logo: z
                      .string()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nText to use when displaying UI for wide organization logos, a feature\nthat is currently not available on the Zulip Cloud Free plan.\n\nUseful only for clients supporting administrative UI for uploading\na new wide organization logo to brand the organization.\n',
                      })
                      .exactOptional(),
                    realm_default_external_accounts: z
                      .record(
                        z.string(),
                        z
                          .strictObject({
                            name: z
                              .string()
                              .meta({ description: 'The name of the external account provider\n' })
                              .exactOptional(),
                            text: z
                              .string()
                              .meta({ description: 'The text describing the external account.\n' })
                              .exactOptional(),
                            hint: z
                              .string()
                              .meta({
                                description:
                                  'The help text to be displayed for the\ncustom profile field in user-facing\nsettings UI for configuring custom\nprofile fields for this account.\n',
                              })
                              .exactOptional(),
                            url_pattern: z
                              .string()
                              .meta({
                                description:
                                  'The regex pattern of the URL of a profile page\non the external site.\n',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              '`{site_name}`: Dictionary containing the details of the\ndefault external account provider with the name of the\nwebsite as the key.\n',
                          }),
                      )
                      .meta({
                        description:
                          "Present if `realm` is present in `fetch_event_types`.\n\nDictionary where each entry describes a default external\naccount type that can be configured with Zulip's [custom\nprofile fields feature](/help/custom-profile-fields).\n\n**Changes**: New in Zulip 2.1.0.\n",
                      })
                      .exactOptional(),
                    realm_default_avatar_source: z
                      .string()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nThe avatar data source type for new users.\n\n- "G" = Hosted by Gravatar\n- "J" = Generated using Jdenticon\n\nNote that "U" is not a supported value here, since there is\nno such thing as a "default" user-uploaded avatar.\n\n**Changes**: New in Zulip 12.0 (feature level 456).\n',
                      })
                      .exactOptional(),
                    jitsi_server_url: z
                      .string()
                      .meta({
                        description:
                          "Present if `realm` is present in `fetch_event_types`.\n\nThe base URL to be used to create Jitsi video calls. Equals\n`realm_jitsi_server_url ?? server_jitsi_server_url`.\n\n**Changes**: Deprecated in Zulip 8.0 (feature level 212) and will\neventually be removed. Previously, the Jitsi server to use was not\nconfigurable on a per-realm basis, and this field contained the server's\nconfigured Jitsi server. (Which is now provided as\n`server_jitsi_server_url`). Clients supporting older versions should fall\nback to this field when creating calls: using `realm_jitsi_server_url ??\nserver_jitsi_server_url` with newer servers and using `jitsi_server_url`\nwith servers below feature level 212.\n",
                        deprecated: true,
                      })
                      .exactOptional(),
                    development_environment: z
                      .boolean()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nWhether this Zulip server is a development environment. Used\nto control certain features or UI (such as error popups)\nthat should only apply when connected to a Zulip development\nenvironment.\n',
                      })
                      .exactOptional(),
                    server_generation: z
                      .int()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nA timestamp indicating when the process hosting this\nevent queue was started. Clients will likely only find\nthis value useful for inclusion in detailed error reports.\n',
                      })
                      .exactOptional(),
                    password_min_length: z
                      .int()
                      .meta({
                        description:
                          "Present if `realm` is present in `fetch_event_types`.\n\nThis Zulip server's configured minimum required length for passwords.\nNecessary for password change UI to show whether the password\nwill be accepted.\n",
                      })
                      .exactOptional(),
                    password_max_length: z
                      .int()
                      .meta({
                        description:
                          "Present if `realm` is present in `fetch_event_types`.\n\nThis Zulip server's configured maximum length for passwords.\nNecessary for password change UI to show whether the password\nwill be accepted.\n\n**Changes**: New in Zulip 10.0 (feature level 338).\n",
                      })
                      .exactOptional(),
                    password_min_guesses: z
                      .int()
                      .meta({
                        description:
                          "Present if `realm` is present in `fetch_event_types`.\n\nThis Zulip server's configured minimum `zxcvbn` minimum guesses.\nNecessary for password change UI to show whether the password\nwill be accepted.\n",
                      })
                      .exactOptional(),
                    gif_rating_policy_options: z
                      .record(
                        z.string(),
                        z
                          .strictObject({
                            name: z
                              .string()
                              .meta({ description: 'The description of the rating option.\n' })
                              .exactOptional(),
                            id: z
                              .int()
                              .meta({ description: 'The ID of the rating option.\n' })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              '`{rating_name}`: Dictionary containing the details of the\nrating with the name of the rating as\nthe key.\n',
                          }),
                      )
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nDictionary where each entry describes a valid rating configuration\nthat is available on this server and could be selected by an\norganization administrator.\n\nUseful for administrative settings UI that allows changing the\nallowed rating of GIFs.\n\n**Changes**: Before Zulip 12.0 (feature level 453), this was\ncalled `gif_rating_options`.\n\n**Changes**: Before Zulip 12.0 (feature level 442), this was called\n`giphy_rating_options` and only supported the original GIPHY gif picker\nintegration.\n\n`giphy_rating_options` was new in Zulip 4.0 (feature level 55).\n',
                      })
                      .exactOptional(),
                    max_file_upload_size_mib: z
                      .int()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nThe maximum file size that can be uploaded to this Zulip organization.\n',
                      })
                      .exactOptional(),
                    max_avatar_file_size_mib: z
                      .int()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nThe maximum avatar size that can be uploaded to this Zulip server.\n',
                      })
                      .exactOptional(),
                    server_inline_image_preview: z
                      .boolean()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nWhether the server is configured with support for inline image previews.\nClients containing administrative UI for changing\n`realm_inline_image_preview` should consult this field before offering\nthat feature.\n',
                      })
                      .exactOptional(),
                    server_inline_url_embed_preview: z
                      .boolean()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nWhether the server is configured with support for inline URL previews.\nClients containing administrative UI for changing\n`realm_inline_url_embed_preview` should consult this field before offering\nthat feature.\n',
                      })
                      .exactOptional(),
                    server_thumbnail_formats: z
                      .array(
                        z.strictObject({
                          name: z
                            .string()
                            .meta({
                              description: 'The file path component of the thumbnail format.\n',
                            })
                            .exactOptional(),
                          max_width: z
                            .int()
                            .meta({ description: 'The maximum width of this format.\n' })
                            .exactOptional(),
                          max_height: z
                            .int()
                            .meta({ description: 'The maximum height of this format.\n' })
                            .exactOptional(),
                          format: z
                            .string()
                            .meta({ description: 'The extension of this format.\n' })
                            .exactOptional(),
                          animated: z
                            .boolean()
                            .meta({
                              description:
                                'If this file format is animated. These formats\nare only generated for uploaded images which\nthemselves are animated.\n',
                            })
                            .exactOptional(),
                        }),
                      )
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nA list describing the image formats that uploaded\nimages will be thumbnailed into. Any image with a\nsource starting with `/user_uploads/thumbnail/` can\nhave its last path component replaced with any of the\nnames contained in this list, to obtain the desired\nthumbnail size.\n\nSee [Images in Markdown messages](/api/message-formatting#images)\nfor details of how Zulip renders images, and how\nclients should handle them.\n\n**Changes**: New in Zulip 9.0 (feature level 273).\n',
                      })
                      .exactOptional(),
                    server_avatar_changes_disabled: z
                      .boolean()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nWhether the server allows avatar changes. Similar to\n`realm_avatar_changes_disabled` but based on the `AVATAR_CHANGES_DISABLED`\nZulip server level setting.\n',
                      })
                      .exactOptional(),
                    server_name_changes_disabled: z
                      .boolean()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nWhether the server allows name changes. Similar to\n`realm_name_changes_disabled` but based on the `NAME_CHANGES_DISABLED`\nZulip server level setting.\n',
                      })
                      .exactOptional(),
                    server_needs_upgrade: z
                      .boolean()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nWhether the server is running an old version based on the Zulip\n[server release lifecycle](https://zulip.readthedocs.io/en/latest/overview/release-lifecycle.html#upgrade-nag),\nsuch that the web app will display to the current user a prominent warning.\n\n**Changes**: New in Zulip 5.0 (feature level 74).\n',
                      })
                      .exactOptional(),
                    server_web_public_streams_enabled: z
                      .boolean()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nThe value of the `WEB_PUBLIC_STREAMS_ENABLED` Zulip server level\nsetting. A server that has disabled this setting intends to not offer [web\npublic channels](/help/public-access-option) to realms it hosts. (Zulip Cloud\ndefaults to `true`; self-hosted servers default to `false`).\n\nClients should use this to determine whether to offer UI for the\nrealm-level setting for enabling web-public channels\n(`realm_enable_spectator_access`).\n\n**Changes**: New in Zulip 5.0 (feature level 110).\n',
                      })
                      .exactOptional(),
                    server_emoji_data_url: z
                      .string()
                      .meta({
                        description:
                          "Present if `realm` is present in `fetch_event_types`.\n\nThe URL to a JSON file that describes which emoji names map to which\nemoji codes, for all Unicode emoji this Zulip server accepts.\n\nThe data at the given URL is a JSON object with one property, `code_to_names`.\nThe value of that property is a JSON object where each key is an\n[emoji code](/api/add-reaction#parameter-emoji_code) for an available\nUnicode emoji, and each value is the corresponding\n[emoji names](/api/add-reaction#parameter-emoji_name) for this emoji,\nwith the canonical name for the emoji always appearing first.\n\nThe HTTP response at that URL will have appropriate HTTP caching headers, such\nany HTTP implementation should get a cached version if emoji haven't changed\nsince the last request.\n\n**Changes**: New in Zulip 6.0 (feature level 140).\n",
                      })
                      .exactOptional(),
                    server_google_meet_app_internal: z
                      .boolean()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nWhether a configured Google Meet video call integration should be\nconsidered to have an internal, workspace-restricted audience.\n\nClients should use this to warn users that the video call feature\nis restricted to a particular Google Workspace before starting the\nGoogle OAuth flow for the Google Meet video call integration.\n\n**Changes**: New in Zulip 13.0 (feature level 514).\n',
                      })
                      .exactOptional(),
                    server_jitsi_server_url: z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nThe URL of the Jitsi server that the Zulip server is configured to use by\ndefault; the organization-level setting `realm_jitsi_server_url` takes\nprecedence over this setting when both are set.\n\n**Changes**: New in Zulip 8.0 (feature level 212). Previously, this value\nwas available as the now-deprecated `jitsi_server_url`.\n',
                      })
                      .exactOptional(),
                    server_can_summarize_topics: z
                      .boolean()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`\n\nWhether topic summarization is enabled in the server or\nnot depending upon whether `TOPIC_SUMMARIZATION_MODEL`\nis set or not.\n\n**Changes**: New in Zulip 10.0 (feature level 350).\n',
                      })
                      .exactOptional(),
                    event_queue_longpoll_timeout_seconds: z
                      .int()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nRecommended client-side HTTP request timeout for [`GET /events`](/api/get-events) calls.\nThis is guaranteed to be somewhat greater than the heartbeat timeout. It is important\nthat clients respect this parameter, so that increases in the heartbeat timeout do not\nbreak clients.\n\n**Changes**: New in Zulip 5.0 (feature level 74). Previously,\nthis was hardcoded to 90 seconds, and clients should use that as a fallback\nvalue when interacting with servers where this field is not present.\n',
                      })
                      .exactOptional(),
                    realm_billing: z
                      .strictObject({
                        has_pending_sponsorship_request: z
                          .boolean()
                          .meta({
                            description:
                              'Whether there is a pending sponsorship request for the organization. Note that\nthis field will always be `false` if the user is not in `can_manage_billing_group`.\n\n**Changes**: New in Zulip 10.0 (feature level 363).\n',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'Present if `realm_billing` is present in `fetch_event_types`.\n\nA dictionary containing billing information of the organization.\n\n**Changes**: New in Zulip 10.0 (feature level 363).\n',
                      })
                      .exactOptional(),
                    realm_moderation_request_channel_id: z
                      .int()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nThe ID of the private channel to which messages flagged by users for\nmoderation are sent. Moderators can use this channel to review and\nact on reported content.\n\nWill be `-1` if moderation requests are disabled.\n\nClients should check whether moderation requests are disabled to\ndetermine whether to present a "report message" feature in their UI\nwithin a given organization.\n\n**Changes**: New in Zulip 10.0 (feature level 331). Previously,\nno "report message" feature existed in Zulip.\n',
                      })
                      .exactOptional(),
                    realm_new_stream_announcements_stream_id: z
                      .int()
                      .meta({
                        description:
                          "Present if `realm` is present in `fetch_event_types`.\n\nThe ID of the channel to which automated messages announcing the\n[creation of new channels][new-channel-announce] are sent.\n\nWill be `-1` if such automated messages are disabled.\n\nSince these automated messages are sent by the server, this field is\nprimarily relevant to clients containing UI for changing it.\n\n[new-channel-announce]: /help/configure-automated-notices#new-channel-announcements\n\n**Changes**: In Zulip 9.0 (feature level 241), renamed 'realm_notifications_stream_id'\nto `realm_new_stream_announcements_stream_id`.\n",
                      })
                      .exactOptional(),
                    realm_signup_announcements_stream_id: z
                      .int()
                      .meta({
                        description:
                          "Present if `realm` is present in `fetch_event_types`.\n\nThe ID of the channel to which automated messages announcing\nthat [new users have joined the organization][new-user-announce] are sent.\n\nWill be `-1` if such automated messages are disabled.\n\nSince these automated messages are sent by the server, this field is\nprimarily relevant to clients containing UI for changing it.\n\n[new-user-announce]: /help/configure-automated-notices#new-user-announcements\n\n**Changes**: In Zulip 9.0 (feature level 241), renamed\n'realm_signup_notifications_stream_id' to `realm_signup_announcements_stream_id`.\n",
                      })
                      .exactOptional(),
                    realm_zulip_update_announcements_stream_id: z
                      .int()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nThe ID of the channel to which automated messages announcing\nnew features or other end-user updates about the Zulip software are sent.\n\nWill be `-1` if such automated messages are disabled.\n\nSince these automated messages are sent by the server, this field is\nprimarily relevant to clients containing UI for changing it.\n\n**Changes**: New in Zulip 9.0 (feature level 242).\n',
                      })
                      .exactOptional(),
                    realm_empty_topic_display_name: z
                      .string()
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nClients declaring the `empty_topic_name` client capability\nshould use the value of `realm_empty_topic_display_name` to\ndetermine how to display the empty string topic.\n\nClients not declaring the `empty_topic_name` client capability\nreceive `realm_empty_topic_display_name` value as the topic name\nreplacing empty string.\n\n**Changes**: New in Zulip 10.0 (feature level 334). Previously,\nthe empty string was not a valid topic name.\n',
                      })
                      .exactOptional(),
                    realm_user_settings_defaults: z
                      .strictObject({
                        twenty_four_hour_time: z
                          .boolean()
                          .nullable()
                          .meta({
                            description:
                              "Whether time should be [displayed in 24-hour notation](/help/change-the-time-format).\n\nA `null` value indicates that the client should use the default time\nformat for the user's locale.\n\n**Changes**: Prior to Zulip 11.0 (feature level 408), `null`\nwas not a valid value for this setting. Note that it was not possible\nto actually set the time format to `null` at this feature level.\n\nNew in Zulip 5.0 (feature level 99). This value was previously\navailable as `realm_default_twenty_four_hour_time` in the top-level\nresponse object (only when `realm` was present in\n`fetch_event_types`).\n",
                          })
                          .exactOptional(),
                        web_mark_read_on_scroll_policy: z
                          .int()
                          .meta({
                            description:
                              'Whether or not to mark messages as read when the user scrolls through their\nfeed.\n\n- 1 - Always\n- 2 - Only in conversation views\n- 3 - Never\n\n**Changes**: New in Zulip 7.0 (feature level 175). Previously, there was no\nway for the user to configure this behavior on the web, and the Zulip web and\ndesktop apps behaved like the "Always" setting when marking messages as read.\n',
                          })
                          .exactOptional(),
                        web_channel_default_view: z
                          .int()
                          .meta({
                            description:
                              'Web/desktop app setting controlling the default navigation\nbehavior when clicking on a channel link.\n\n- 1 - Top topic in the channel\n- 2 - Channel feed\n- 3 - List of topics\n- 4 - Top unread topic in channel\n\n**Changes**: The "Top unread topic in channel" is new in Zulip 11.0\n(feature level 401).\n\nIn Zulip 11.0 (feature level 383), we added a new option "List of topics"\nto this setting.\n\nNew in Zulip 9.0 (feature level 269). Previously, this\nwas not configurable, and every user had the "Channel feed" behavior.\n',
                          })
                          .exactOptional(),
                        starred_message_counts: z
                          .boolean()
                          .meta({
                            description:
                              'Whether clients should display the [number of starred\nmessages](/help/star-a-message#display-the-number-of-starred-messages).\n',
                          })
                          .exactOptional(),
                        receives_typing_notifications: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the user is configured to receive typing notifications from\nother users. The server will only deliver typing notifications events\nto users who for whom this is enabled.\n\n**Changes**: New in Zulip 9.0 (feature level 253). Previously, there were\nonly options to disable sending typing notifications.\n',
                          })
                          .exactOptional(),
                        web_suggest_update_timezone: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the user should be shown an alert, offering to update their\n[profile time zone](/help/change-your-timezone), when the time displayed\nfor the profile time zone differs from the current time displayed by the\ntime zone configured on their device.\n\n**Changes**: New in Zulip 10.0 (feature level 329).\n',
                          })
                          .exactOptional(),
                        fluid_layout_width: z
                          .boolean()
                          .meta({
                            description:
                              "Whether to use the [maximum available screen width](/help/enable-full-width-display)\nfor the web app's center panel (message feed, recent conversations) on wide screens.\n",
                          })
                          .exactOptional(),
                        high_contrast_mode: z
                          .boolean()
                          .meta({
                            description:
                              "This setting is reserved for use to control variations in Zulip's design\nto help visually impaired users.\n",
                          })
                          .exactOptional(),
                        web_font_size_px: z
                          .int()
                          .meta({
                            description:
                              'User-configured primary `font-size` for the web application, in pixels.\n\n**Changes**: New in Zulip 9.0 (feature level 245). Previously, font size was\nonly adjustable via browser zoom. Note that this setting was not fully\nimplemented at this feature level.\n',
                            examples: [14],
                          })
                          .exactOptional(),
                        web_line_height_percent: z
                          .int()
                          .meta({
                            description:
                              'User-configured primary `line-height` for the web application, in percent, so a\nvalue of 120 represents a `line-height` of 1.2.\n\n**Changes**: New in Zulip 9.0 (feature level 245). Previously, line height was\nnot user-configurable. Note that this setting was not fully implemented at this\nfeature level.\n',
                            examples: [122],
                          })
                          .exactOptional(),
                        color_scheme: z
                          .int()
                          .meta({
                            description:
                              'Controls which [color theme](/help/dark-theme) to use.\n\n- 1 - Automatic\n- 2 - Dark theme\n- 3 - Light theme\n\nAutomatic detection is implementing using the standard `prefers-color-scheme`\nmedia query.\n',
                          })
                          .exactOptional(),
                        translate_emoticons: z
                          .boolean()
                          .meta({
                            description:
                              'Whether to [translate emoticons to emoji](/help/configure-emoticon-translations)\nin messages the user sends.\n',
                          })
                          .exactOptional(),
                        display_emoji_reaction_users: z
                          .boolean()
                          .meta({
                            description:
                              'Whether to display the names of reacting users on a message.\n\nWhen enabled, clients should display the names of reacting\nusers, rather than a count, for messages with few total\nreactions. The ideal cutoff may depend on the space\navailable for displaying reactions; the official web\napplication displays names when 3 or fewer total reactions\nare present with this setting enabled.\n\n**Changes**: New in Zulip 6.0 (feature level 125).\n',
                          })
                          .exactOptional(),
                        default_language: z
                          .string()
                          .meta({
                            description:
                              'What [default language](/help/change-your-language) to use for the account.\n\nThis controls both the Zulip UI as well as email notifications sent to the user.\n\nThe value needs to be a standard language code that the Zulip server has\ntranslation data for; for example, `"en"` for English or `"de"` for German.\n',
                          })
                          .exactOptional(),
                        web_home_view: z
                          .string()
                          .meta({
                            description:
                              'The [home view](/help/configure-home-view) used when opening a new\nZulip web app window or hitting the `Esc` keyboard shortcut repeatedly.\n\n- "recent" - Recent conversations view\n- "inbox" - Inbox view\n- "all_messages" - Combined feed view\n\n**Changes**: Before Zulip 12.0 (feature level 454), the Recent\nview had `"recent_topics"` as its string encoding.\n\nNew in Zulip 8.0 (feature level 219). Previously, this was\ncalled `default_view`, which was new in Zulip 4.0 (feature level 42).\n',
                          })
                          .exactOptional(),
                        web_escape_navigates_to_home_view: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the escape key navigates to the\n[configured home view](/help/configure-home-view).\n\n**Changes**: New in Zulip 8.0 (feature level 219). Previously, this\nwas called `escape_navigates_to_default_view`, which was new in Zulip\n5.0 (feature level 107).\n',
                          })
                          .exactOptional(),
                        left_side_userlist: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the users list on left sidebar in narrow windows.\n\nThis feature is not heavily used and is likely to be reworked.\n',
                          })
                          .exactOptional(),
                        emojiset: z
                          .string()
                          .meta({
                            description:
                              'The user\'s configured [emoji set](/help/emoji-and-emoticons#use-emoticons),\nused to display emoji to the user everywhere they appear in the UI.\n\n- "google" - Google modern\n- "twitter" - Twitter\n- "text" - Plain text\n',
                          })
                          .exactOptional(),
                        demote_inactive_streams: z
                          .int()
                          .meta({
                            description:
                              'Whether to [hide inactive channels](/help/manage-inactive-channels) in the left sidebar.\n\n- 1 - Automatic\n- 2 - Always\n- 3 - Never\n',
                          })
                          .exactOptional(),
                        user_list_style: z
                          .int()
                          .meta({
                            description:
                              'The style selected by the user for the right sidebar user list.\n\n- 1 - Compact\n- 2 - With status\n- 3 - With avatar and status\n\n**Changes**: New in Zulip 6.0 (feature level 141).\n',
                          })
                          .exactOptional(),
                        web_animate_image_previews: z
                          .string()
                          .meta({
                            description:
                              'Controls how animated images should be played in the message feed in the web/desktop application.\n\n- "always" - Always play the animated images in the message feed.\n- "on_hover" - Play the animated images on hover over them in the message feed.\n- "never" - Never play animated images in the message feed.\n\n**Changes**: New in Zulip 9.0 (feature level 275).\n',
                          })
                          .exactOptional(),
                        web_stream_unreads_count_display_policy: z
                          .int()
                          .meta({
                            description:
                              'Configuration for which channels should be displayed with a numeric unread count in the left sidebar.\nChannels that do not have an unread count will have a simple dot indicator for whether there are any\nunread messages.\n\n- 1 - All channels\n- 2 - Unmuted channels and topics\n- 3 - No channels\n\n**Changes**: New in Zulip 8.0 (feature level 210).\n',
                          })
                          .exactOptional(),
                        hide_ai_features: z
                          .boolean()
                          .meta({
                            description:
                              'Controls whether user wants AI features like topic summarization to\nbe hidden in all Zulip clients.\n\n**Changes**: New in Zulip 10.0 (feature level 350).\n',
                          })
                          .exactOptional(),
                        web_inbox_show_channel_folders: z
                          .boolean()
                          .meta({
                            description:
                              "Determines whether [channel folders](/help/channel-folders)\nare used to organize how conversations with unread messages\nare displayed in the web/desktop application's Inbox view.\n\n**Changes**: New in Zulip 12.0 (feature level 431).\n",
                          })
                          .exactOptional(),
                        web_left_sidebar_topics_order: z
                          .int()
                          .meta({
                            description:
                              "Whether the web/desktop application's left sidebar lists a\nchannel's resolved topics after its unresolved ones.\nSubscriptions can override this per channel with the\nsubscription property of the same name.\n\n- 1 - All topics in order of recent activity\n- 2 - Resolved topics after unresolved topics\n\n**Changes**: New in Zulip 14.0 (feature level 525).\n",
                          })
                          .exactOptional(),
                        web_left_sidebar_show_channel_folders: z
                          .boolean()
                          .meta({
                            description:
                              "Determines whether [channel folders](/help/channel-folders)\nare used to organize how channels are displayed in the\nweb/desktop application's left sidebar.\n\n**Changes**: New in Zulip 11.0 (feature level 411).\n",
                          })
                          .exactOptional(),
                        web_left_sidebar_unreads_count_summary: z
                          .boolean()
                          .meta({
                            description:
                              "Determines whether the web/desktop application's left sidebar displays\nthe unread message count summary.\n\n**Changes**: New in Zulip 11.0 (feature level 398).\n",
                          })
                          .exactOptional(),
                        enable_stream_desktop_notifications: z
                          .boolean()
                          .meta({
                            description:
                              'Enable visual desktop notifications for channel messages.\n',
                          })
                          .exactOptional(),
                        enable_stream_email_notifications: z
                          .boolean()
                          .meta({
                            description: 'Enable email notifications for channel messages.\n',
                          })
                          .exactOptional(),
                        enable_stream_push_notifications: z
                          .boolean()
                          .meta({
                            description: 'Enable mobile notifications for channel messages.\n',
                          })
                          .exactOptional(),
                        enable_stream_audible_notifications: z
                          .boolean()
                          .meta({
                            description:
                              'Enable audible desktop notifications for channel messages.\n',
                          })
                          .exactOptional(),
                        notification_sound: z
                          .string()
                          .meta({ description: 'Notification sound name.\n' })
                          .exactOptional(),
                        enable_desktop_notifications: z
                          .boolean()
                          .meta({
                            description:
                              'Enable visual desktop notifications for direct messages and @-mentions.\n',
                          })
                          .exactOptional(),
                        enable_sounds: z
                          .boolean()
                          .meta({
                            description:
                              'Enable audible desktop notifications for direct messages and\n@-mentions.\n',
                          })
                          .exactOptional(),
                        enable_offline_email_notifications: z
                          .boolean()
                          .meta({
                            description:
                              'Enable email notifications for direct messages and @-mentions received\nwhen the user is offline.\n',
                          })
                          .exactOptional(),
                        enable_offline_push_notifications: z
                          .boolean()
                          .meta({
                            description:
                              'Enable mobile notification for direct messages and @-mentions received\nwhen the user is offline.\n',
                          })
                          .exactOptional(),
                        enable_online_push_notifications: z
                          .boolean()
                          .meta({
                            description:
                              'Enable mobile notification for direct messages and @-mentions received\nwhen the user is online.\n',
                          })
                          .exactOptional(),
                        enable_followed_topic_desktop_notifications: z
                          .boolean()
                          .meta({
                            description:
                              'Enable visual desktop notifications for messages sent to followed topics.\n\n**Changes**: New in Zulip 8.0 (feature level 189).\n',
                          })
                          .exactOptional(),
                        enable_followed_topic_email_notifications: z
                          .boolean()
                          .meta({
                            description:
                              'Enable email notifications for messages sent to followed topics.\n\n**Changes**: New in Zulip 8.0 (feature level 189).\n',
                          })
                          .exactOptional(),
                        enable_followed_topic_push_notifications: z
                          .boolean()
                          .meta({
                            description:
                              'Enable push notifications for messages sent to followed topics.\n\n**Changes**: New in Zulip 8.0 (feature level 189).\n',
                          })
                          .exactOptional(),
                        enable_followed_topic_audible_notifications: z
                          .boolean()
                          .meta({
                            description:
                              'Enable audible desktop notifications for messages sent to followed topics.\n\n**Changes**: New in Zulip 8.0 (feature level 189).\n',
                          })
                          .exactOptional(),
                        enable_digest_emails: z
                          .boolean()
                          .meta({ description: 'Enable digest emails when the user is away.\n' })
                          .exactOptional(),
                        enable_marketing_emails: z
                          .boolean()
                          .meta({
                            description:
                              'Enable marketing emails. Has no function outside Zulip Cloud.\n',
                          })
                          .exactOptional(),
                        enable_login_emails: z
                          .boolean()
                          .meta({
                            description: 'Enable email notifications for new logins to account.\n',
                          })
                          .exactOptional(),
                        message_content_in_email_notifications: z
                          .boolean()
                          .meta({
                            description:
                              "Include the message's content in email notifications for new messages.\n",
                          })
                          .exactOptional(),
                        pm_content_in_desktop_notifications: z
                          .boolean()
                          .meta({
                            description:
                              'Include content of direct messages in desktop notifications.\n',
                          })
                          .exactOptional(),
                        wildcard_mentions_notify: z
                          .boolean()
                          .meta({
                            description:
                              'Whether wildcard mentions (E.g. @**all**) should send notifications\nlike a personal mention.\n',
                          })
                          .exactOptional(),
                        enable_followed_topic_wildcard_mentions_notify: z
                          .boolean()
                          .meta({
                            description:
                              'Whether wildcard mentions (e.g., @**all**) in messages sent to followed topics\nshould send notifications like a personal mention.\n\n**Changes**: New in Zulip 8.0 (feature level 189).\n',
                          })
                          .exactOptional(),
                        desktop_icon_count_display: z
                          .int()
                          .meta({
                            description:
                              'Unread count badge (appears in desktop sidebar and browser tab)\n\n- 1 - All unread messages\n- 2 - DMs, mentions, and followed topics\n- 3 - DMs and mentions\n- 4 - None\n\n**Changes**: In Zulip 8.0 (feature level 227), added `DMs, mentions,\nand followed topics` option, renumbering the options to insert it in\norder.\n',
                          })
                          .exactOptional(),
                        realm_name_in_email_notifications_policy: z
                          .int()
                          .meta({
                            description:
                              'Whether to [include organization name in subject of message notification\nemails](/help/email-notifications#include-organization-name-in-subject-line).\n\n- 1 - Automatic\n- 2 - Always\n- 3 - Never\n\n**Changes**: New in Zulip 7.0 (feature level 168), replacing the\nprevious `realm_name_in_notifications` boolean;\n`true` corresponded to `Always`, and `false` to `Never`.\n',
                          })
                          .exactOptional(),
                        automatically_follow_topics_policy: z
                          .int()
                          .meta({
                            description:
                              'Which [topics to follow automatically](/help/mute-a-topic).\n\n- 1 - Topics the user participates in\n- 2 - Topics the user sends a message to\n- 3 - Topics the user starts\n- 4 - Never\n\n**Changes**: New in Zulip 8.0 (feature level 214).\n',
                          })
                          .exactOptional(),
                        automatically_unmute_topics_in_muted_streams_policy: z
                          .int()
                          .meta({
                            description:
                              'Which [topics to unmute automatically in muted channels](/help/mute-a-topic).\n\n- 1 - Topics the user participates in\n- 2 - Topics the user sends a message to\n- 3 - Topics the user starts\n- 4 - Never\n\n**Changes**: New in Zulip 8.0 (feature level 214).\n',
                          })
                          .exactOptional(),
                        automatically_follow_topics_where_mentioned: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the server will automatically mark the user as following\ntopics where the user is mentioned.\n\n**Changes**: New in Zulip 8.0 (feature level 235).\n',
                          })
                          .exactOptional(),
                        resolved_topic_notice_auto_read_policy: z
                          .string()
                          .meta({
                            description:
                              'Controls whether the resolved-topic notices are marked as read.\n\n- "always" - Always mark resolved-topic notices as read.\n- "except_followed" - Mark resolved-topic notices as read in topics not followed by the user.\n- "never" - Never mark resolved-topic notices as read.\n\n**Changes**: New in Zulip 11.0 (feature level 385).\n',
                          })
                          .exactOptional(),
                        presence_enabled: z
                          .boolean()
                          .meta({
                            description:
                              'Display the presence status to other users when online.\n',
                          })
                          .exactOptional(),
                        enter_sends: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the user setting for [sending on pressing Enter](/help/configure-send-message-keys)\nin the compose box is enabled.\n',
                          })
                          .exactOptional(),
                        enable_drafts_synchronization: z
                          .boolean()
                          .meta({
                            description:
                              'A boolean parameter to control whether synchronizing drafts is enabled for\nthe user. When synchronization is disabled, all drafts stored in the server\nwill be automatically deleted from the server.\n\nThis does not do anything (like sending events) to delete local copies of\ndrafts stored in clients.\n',
                          })
                          .exactOptional(),
                        email_notifications_batching_period_seconds: z
                          .int()
                          .meta({
                            description:
                              'The duration (in seconds) for which the server should wait to batch\nemail notifications before sending them.\n',
                          })
                          .exactOptional(),
                        available_notification_sounds: z
                          .array(z.string())
                          .meta({
                            description:
                              'Array containing the names of the notification sound options\nsupported by this Zulip server. Only relevant to support UI\nfor configuring notification sounds.\n',
                          })
                          .exactOptional(),
                        emojiset_choices: z
                          .array(
                            z
                              .strictObject({
                                key: z
                                  .string()
                                  .meta({
                                    description:
                                      'The key or the name of the emoji set which will be the value\nof `emojiset` if this emoji set is chosen.\n',
                                  })
                                  .exactOptional(),
                                text: z
                                  .string()
                                  .meta({ description: 'The text describing the emoji set.\n' })
                                  .exactOptional(),
                              })
                              .meta({ description: 'Object describing a emoji set.\n' }),
                          )
                          .meta({
                            description:
                              'Array of dictionaries where each dictionary describes an emoji set\nsupported by this version of the Zulip server.\n\nOnly relevant to clients with configuration UI for choosing an emoji set;\nthe currently selected emoji set is available in the `emojiset` key.\n\nSee [PATCH /settings](/api/update-settings) for details on\nthe meaning of this setting.\n',
                          })
                          .exactOptional(),
                        send_private_typing_notifications: z
                          .boolean()
                          .meta({
                            description:
                              'Whether [typing notifications](/help/typing-notifications) be sent when composing\ndirect messages.\n\n**Changes**: New in Zulip 5.0 (feature level 105).\n',
                          })
                          .exactOptional(),
                        send_stream_typing_notifications: z
                          .boolean()
                          .meta({
                            description:
                              'Whether [typing notifications](/help/typing-notifications) be sent when composing\nchannel messages.\n\n**Changes**: New in Zulip 5.0 (feature level 105).\n',
                          })
                          .exactOptional(),
                        send_read_receipts: z
                          .boolean()
                          .meta({
                            description:
                              "Whether other users are allowed to see whether you've\nread messages.\n\n**Changes**: New in Zulip 5.0 (feature level 105).\n",
                          })
                          .exactOptional(),
                        allow_private_data_export: z
                          .boolean()
                          .meta({
                            description:
                              'Whether organization administrators are allowed to\nexport your private data.\n\n**Changes**: New in Zulip 10.0 (feature level 293).\n',
                          })
                          .exactOptional(),
                        email_address_visibility: EmailAddressVisibilitySchema.exactOptional(),
                        web_navigate_to_sent_message: z
                          .boolean()
                          .meta({
                            description:
                              "Web/desktop app setting for whether the user's view should\nautomatically go to the conversation where they sent a message.\n\n**Changes**: New in Zulip 9.0 (feature level 268). Previously,\nthis behavior was not configurable.\n",
                          })
                          .exactOptional(),
                        web_right_click_opens_message_actions_menu: z
                          .boolean()
                          .meta({
                            description:
                              "Web/desktop app setting for whether right-clicking on a message\nopens the message actions menu instead of the browser's context menu.\n\n**Changes**: New in Zulip 14.0 (feature level 526).\n",
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'Present if `realm_user_settings_defaults` is present in `fetch_event_types`.\n\nA dictionary containing the default values of settings for new users.\n\n**Changes**: New in Zulip 5.0 (feature level 95).\n',
                      })
                      .exactOptional(),
                    realm_users: z
                      .array(UserSchema)
                      .meta({
                        description:
                          'Present if `realm_user` is present in `fetch_event_types`.\n\nA array of dictionaries where each entry describes a user\nwhose account has not been deactivated. Note that unlike\nthe usual User dictionary, this does not contain the `is_active`\nkey, as all the users present in this array have active accounts.\n\nIf the current user is a guest whose access to users is limited by a\n`can_access_all_users_group` policy, and the event queue was registered\nwith the `user_list_incomplete` client capability, then users that the\ncurrent user cannot access will not be included in this array. If the\ncurrent user\'s access to a user is restricted but the client lacks this\ncapability, then that inaccessible user will appear in the users array as\nan "Unknown user" object with the usual format but placeholder data whose\nonly variable content is the user ID.\n\nSee also `cross_realm_bots` and `realm_non_active_users`.\n\n**Changes**: Before Zulip 8.0 (feature level 232), the\n`user_list_incomplete` client capability did not exist, and so all\nclients whose access to a new user was prevented by\n`can_access_all_users_group` policy would receive a fake "Unknown\nuser" event for such users.\n',
                      })
                      .exactOptional(),
                    realm_non_active_users: z
                      .array(UserSchema)
                      .meta({
                        description:
                          'Present if `realm_user` is present in `fetch_event_types`.\n\nA array of dictionaries where each entry describes a user\nwhose account has been deactivated. Note that unlike\nthe usual User dictionary this does not contain the `is_active`\nkey as all the users present in this array have deactivated\naccounts.\n',
                      })
                      .exactOptional(),
                    avatar_source: z
                      .string()
                      .meta({
                        description:
                          'Present if `realm_user` is present in `fetch_event_types`.\n\nThe avatar data source type for the current user. Valid values are:\n\n- "G" = Hosted by Gravatar\n- "J" = Generated using Jdenticon\n- "U" = Uploaded by user\n\n**Changes**: The "J" value is new in Zulip 12.0 (feature level 466).\nThe avatar data source type for the current user.\n',
                      })
                      .exactOptional(),
                    avatar_url_medium: z
                      .string()
                      .meta({
                        description:
                          "Present if `realm_user` is present in `fetch_event_types`.\n\nThe avatar URL for the current user at 500x500 resolution, appropriate\nfor use in settings UI showing the user's avatar.\n",
                      })
                      .exactOptional(),
                    avatar_url: z
                      .string()
                      .meta({
                        description:
                          'Present if `realm_user` is present in `fetch_event_types`.\n\nThe URL of the avatar for the current user at 100x100\nresolution. See also `avatar_url_medium`.\n',
                      })
                      .exactOptional(),
                    can_create_streams: z
                      .boolean()
                      .meta({
                        description:
                          "Present if `realm_user` is present in `fetch_event_types`.\n\nWhether the current user is allowed to create at least one type\nof channel with the organization's [channel creation\npolicy](/help/configure-who-can-create-channels). Its value will\nalways equal `can_create_public_streams || can_create_private_streams`.\n\n**Changes**: Deprecated in Zulip 5.0 (feature level 102), when\nthe new `create_private_stream_policy` and\n`create_public_stream_policy` properties introduced the\npossibility that a user could only create one type of channel.\n\nThis field will be removed in a future release.\n",
                        deprecated: true,
                      })
                      .exactOptional(),
                    can_create_public_streams: z
                      .boolean()
                      .meta({
                        description:
                          "Present if `realm_user` is present in `fetch_event_types`.\n\nWhether the current user is allowed to create public channels with\nthe organization's [channel creation policy](/help/configure-who-can-create-channels).\n\n**Changes**: New in Zulip 5.0 (feature level 102). In older\nversions, the deprecated `can_create_streams` property should be\nused to determine whether the user can create public channels.\n",
                      })
                      .exactOptional(),
                    can_create_private_streams: z
                      .boolean()
                      .meta({
                        description:
                          "Present if `realm_user` is present in `fetch_event_types`.\n\nWhether the current user is allowed to create private channels with\nthe organization's [channel creation policy](/help/configure-who-can-create-channels).\n\n**Changes**: New in Zulip 5.0 (feature level 102). In older\nversions, the deprecated `can_create_streams` property should be\nused to determine whether the user can create private channels.\n",
                      })
                      .exactOptional(),
                    can_create_web_public_streams: z
                      .boolean()
                      .meta({
                        description:
                          "Present if `realm_user` is present in `fetch_event_types`.\n\nWhether the current user is allowed to create public channels with\nthe organization's [channel creation policy](/help/configure-who-can-create-channels).\n\nNote that this will be false if the Zulip server does not have the\n`WEB_PUBLIC_STREAMS_ENABLED` setting enabled or if the organization has\nnot enabled the `enable_spectator_access` realm setting.\n\n**Changes**: New in Zulip 5.0 (feature level 103).\n",
                      })
                      .exactOptional(),
                    can_subscribe_other_users: z
                      .boolean()
                      .meta({
                        description:
                          "Present if `realm_user` is present in `fetch_event_types`.\n\nWhether the current user is allowed to subscribe other users to channels with\nthe organization's [channels policy](/help/configure-who-can-invite-to-channels).\n",
                      })
                      .exactOptional(),
                    can_invite_others_to_realm: z
                      .boolean()
                      .meta({
                        description:
                          'Present if `realm_user` is present in `fetch_event_types`.\n\nWhether the current user [is allowed to invite others][who-can-send-invitations]\nto the organization.\n\n**Changes**: New in Zulip 4.0 (feature level 51).\n\n[who-can-send-invitations]: /help/restrict-account-creation#change-who-can-send-invitations\n',
                      })
                      .exactOptional(),
                    is_admin: z
                      .boolean()
                      .meta({
                        description:
                          'Present if `realm_user` is present in `fetch_event_types`.\n\nWhether the current user is at least an [organization administrator](/api/roles-and-permissions).\n',
                      })
                      .exactOptional(),
                    is_owner: z
                      .boolean()
                      .meta({
                        description:
                          'Present if `realm_user` is present in `fetch_event_types`.\n\nWhether the current user is an [organization owner](/api/roles-and-permissions).\n\n**Changes**: New in Zulip 3.0 (feature level 11).\n',
                      })
                      .exactOptional(),
                    is_moderator: z
                      .boolean()
                      .meta({
                        description:
                          'Present if `realm_user` is present in `fetch_event_types`.\n\nWhether the current user is at least an [organization moderator](/api/roles-and-permissions).\n\n**Changes**: Prior to Zulip 11.0 (feature level 380), this was only true\nfor users whose role was exactly the moderator role.\n\nNew in Zulip 4.0 (feature level 60).\n',
                      })
                      .exactOptional(),
                    is_guest: z
                      .boolean()
                      .meta({
                        description:
                          'Present if `realm_user` is present in `fetch_event_types`.\n\nWhether the current user is a [guest user](/api/roles-and-permissions).\n',
                      })
                      .exactOptional(),
                    user_id: z
                      .int()
                      .meta({
                        description:
                          'Present if `realm_user` is present in `fetch_event_types`.\n\nThe unique ID for the current user.\n',
                      })
                      .exactOptional(),
                    email: z
                      .string()
                      .meta({
                        description:
                          "Present if `realm_user` is present in `fetch_event_types`.\n\nThe Zulip API email address for the current user. See also\n`delivery_email`; these may be the same or different depending\non the user's `email_address_visibility` policy.\n",
                      })
                      .exactOptional(),
                    delivery_email: z
                      .string()
                      .meta({
                        description:
                          "Present if `realm_user` is present in `fetch_event_types`.\n\nThe user's email address, appropriate for UI for changing\nthe user's email address. See also `email`.\n",
                      })
                      .exactOptional(),
                    full_name: z
                      .string()
                      .meta({
                        description:
                          'Present if `realm_user` is present in `fetch_event_types`.\n\nThe full name of the current user.\n',
                      })
                      .exactOptional(),
                    cross_realm_bots: z
                      .array(
                        z.intersection(
                          UserBaseSchema,
                          z.strictObject({
                            user_id: z.any().exactOptional(),
                            delivery_email: z.any().exactOptional(),
                            email: z.any().exactOptional(),
                            full_name: z.any().exactOptional(),
                            date_joined: z.any().exactOptional(),
                            is_active: z.any().exactOptional(),
                            is_owner: z.any().exactOptional(),
                            is_admin: z.any().exactOptional(),
                            is_guest: z.any().exactOptional(),
                            is_bot: z.any().exactOptional(),
                            is_system_bot: z
                              .boolean()
                              .meta({
                                description:
                                  "Whether the user is a system bot. System bots are special\nbot user accounts that are managed by the system, rather than\nthe organization's administrators.\n\n**Changes**: This field was called `is_cross_realm_bot`\nbefore Zulip 5.0 (feature level 83).\n",
                              })
                              .exactOptional(),
                            bot_type: z.any().nullable().exactOptional(),
                            bot_owner_id: z.any().nullable().exactOptional(),
                            role: z.any().exactOptional(),
                            timezone: z.any().exactOptional(),
                            avatar_url: z.any().nullable().exactOptional(),
                            avatar_version: z.any().exactOptional(),
                            is_imported_stub: z.any().exactOptional(),
                          }),
                        ),
                      )
                      .meta({
                        description:
                          'Present if `realm_user` is present in `fetch_event_types`.\n\nArray of dictionaries where each dictionary contains details of\na single cross realm bot. Cross-realm bots are special system bot accounts\nlike Notification Bot.\n\nMost clients will want to combine this with `realm_users` in many\ncontexts.\n',
                      })
                      .exactOptional(),
                    server_report_message_types: z
                      .array(
                        z.strictObject({
                          key: z
                            .string()
                            .meta({ description: 'The unique ID for the report message type.\n' })
                            .exactOptional(),
                          name: z
                            .string()
                            .meta({
                              description:
                                "The user-facing string for the report message type, to be\ndisplayed in the report message UI, in the user's language.\nNote that the actual report will use the name for this type\nin the organization's default language.\n",
                            })
                            .exactOptional(),
                        }),
                      )
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nA list of objects where each object describes a supported\nreport type for the [message report](/help/report-a-message)\nfeature.\n\n**Changes**: New in Zulip 12.0 (feature level 435).\n',
                      })
                      .exactOptional(),
                    server_supported_permission_settings: z
                      .strictObject({
                        realm: z
                          .record(z.string(), GroupPermissionSettingSchema)
                          .meta({
                            description:
                              'Configuration for realm level group permission settings.\n',
                          })
                          .exactOptional(),
                        stream: z
                          .record(z.string(), GroupPermissionSettingSchema)
                          .meta({
                            description:
                              'Configuration for channel level group permission settings.\n',
                          })
                          .exactOptional(),
                        group: z
                          .record(z.string(), GroupPermissionSettingSchema)
                          .meta({
                            description:
                              'Configuration for group level group permission settings.\n',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'Present if `realm` is present in `fetch_event_types`.\n\nMetadata detailing the valid values for permission settings that\nuse [group-setting values](/api/group-setting-values). Clients\nshould use these data as explained in the\n[main documentation](/api/group-setting-values#permitted-values)\nto determine what values to present as possible values for these\nsettings in UI components.\n\n**Changes**: Before Zulip 10.0 (feature level 326), this part of\nthe response had a documented-as-unstable format not suitable\nfor general client use, and should be ignored.\n\nNew in Zulip 8.0 (feature level 221).\n',
                      })
                      .exactOptional(),
                    max_bulk_subscription_messages: z
                      .number()
                      .meta({
                        description:
                          'The maximum number of affected users for which the server will respect the\n[`send_new_subscription_messages` parameter][new-subs], when subscribing\nusers to a channel, and the [`send_messages_to_removed_subscribers`\nparameter][removed-subs], when unsubscribing users from a channel.\n\n**Changes**: Prior to Zulip 13.0 (feature level 515), this field\nwas named `max_bulk_new_subscription_messages` as it only applied when\nsubscribing users to a channel.\n\nNew in Zulip 11.0 (feature level 397).\n\n[new-subs]: /api/subscribe#parameter-send_new_subscription_messages\n[removed-subs]: /api/unsubscribe#parameter-send_messages_to_removed_subscribers\n',
                        examples: [100],
                      })
                      .exactOptional(),
                  })
                  .meta({
                    examples: [
                      {
                        last_event_id: -1,
                        msg: '',
                        queue_id: 'fb67bf8a-c031-47cc-84cf-ed80accacda8',
                        idle_queue_timeout_secs: 600,
                        realm_emoji: {
                          '1': {
                            author_id: 5,
                            deactivated: false,
                            id: '1',
                            name: 'green_tick',
                            source_url: '/user_avatars/1/emoji/images/1.png',
                          },
                          '2': {
                            author_id: 3,
                            deactivated: false,
                            id: '2',
                            name: 'animated_img',
                            source_url: '/user_avatars/1/emoji/images/animated_img.gif',
                            still_url: '/user_avatars/1/emoji/images/still/animated_img.png',
                          },
                        },
                        result: 'success',
                        zulip_feature_level: 2,
                        zulip_version: '5.0-dev-1650-gc3fd37755f',
                        zulip_merge_base: '5.0-dev-1646-gea6b21cd8c',
                      },
                    ],
                  }),
              ),
            ),
          },
        },
      },
    },
  }),
  validator(
    'form',
    z.object({
      apply_markdown: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Set to `true` if you would like the content to be rendered in HTML\nformat (otherwise the API will return the raw text that the user\nentered)\n',
          examples: [true],
        })
        .exactOptional(),
      client_gravatar: z
        .stringbool()
        .meta({
          description:
            'Whether the client supports computing gravatars URLs. If\nenabled, `avatar_url` will be included in the response only\nif there is a Zulip avatar, and will be `null` for users who\nare using gravatar as their avatar. This option\nsignificantly reduces the compressed size of user data,\nsince gravatar URLs are long, random strings and thus do not\ncompress well. The `client_gravatar` field is set to `true` if\nclients can compute their own gravatars.\n\nThe default value is `true` for authenticated requests and\n`false` for [unauthenticated\nrequests](/help/public-access-option). Passing `true` in\nan unauthenticated request is an error.\n\n**Changes**: Before Zulip 6.0 (feature level 149), this\nparameter was silently ignored and processed as though it\nwere `false` in unauthenticated requests.\n',
          examples: [false],
        })
        .exactOptional(),
      include_subscribers: z
        .enum(['true', 'false', 'partial'])
        .default('false')
        .meta({
          description:
            "Whether each returned channel object should include a `subscribers`\nfield containing a list of the user IDs of its subscribers.\n\nClient apps supporting organizations with many thousands of users\nshould not pass `true`, because the full subscriber matrix may be\nseveral megabytes of data. The `partial` value, combined with the\n`subscriber_count` and fetching subscribers for individual channels as\nneeded, is recommended to support client app features where channel\nsubscriber data is useful.\n\nIf a client passes `partial` for this parameter, the server may,\nfor some channels, return a subset of the channel's subscribers\nin the `partial_subscribers` field instead of the `subscribers` field,\nwhich always contains the complete set of subscribers.\n\nThe server guarantees that it will always return a `subscribers`\nfield for channels with fewer than 250 total subscribers. When\nreturning a `partial_subscribers` field, the server guarantees\nthat all bot users and users active within the last 14 days will\nbe included. For other cases, the server may use its discretion\nto determine which channels and users to include, balancing between\npayload size and usefulness of the data provided to the client.\n\nPassing `true` in an [unauthenticated\nrequest](/help/public-access-option) is an error.\n\n**Changes**: The `partial` value is new in Zulip 11.0 (feature level 412).\n\nBefore Zulip 6.0 (feature level 149), this parameter was silently\nignored and processed as though it were `false` in unauthenticated\nrequests.\n\nNew in Zulip 2.1.0.\n",
          examples: ['true'],
        })
        .exactOptional(),
      slim_presence: z
        .stringbool()
        .default(false)
        .meta({
          description:
            "If `true`, the `presences` object returned in the response will be keyed\nby user ID and the entry for each user's presence data will be in the\nmodern format.\n\n**Changes**: New in Zulip 3.0 (no feature level; API unstable).\n",
          examples: [true],
        })
        .exactOptional(),
      presence_history_limit_days: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({
          description:
            'Limits how far back in time to fetch user presence data. If not specified,\ndefaults to 14 days. A value of N means that the oldest presence data\nfetched will be from at most N days ago.\n\n**Changes**: New in Zulip 10.0 (feature level 288).\n',
          examples: [365],
        })
        .exactOptional(),
      event_types: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description:
            'A JSON-encoded array indicating which types of events you\'re interested\nin. Values that you might find useful include:\n\n- **message** (messages)\n- **subscription** (changes in your subscriptions)\n- **realm_user** (changes to users in the organization and\n  their properties, such as their name).\n\nIf you do not specify this parameter, you will receive all\nevents, and have to filter out the events not relevant to\nyour client in your client code. For most applications, one\nis only interested in messages, so one specifies:\n`"event_types": ["message"]`\n\nEvent types not supported by the server are ignored, in order to simplify\nthe implementation of client apps that support multiple server versions.\n',
          examples: [['message']],
        })
        .exactOptional(),
      all_public_streams: z
        .stringbool()
        .default(false)
        .meta({
          description:
            "Whether you would like to request message events from all public\nchannels. Useful for workflow bots that you'd like to see all new messages\nsent to public channels. (You can also subscribe the user to private channels).\n",
          examples: [true],
        })
        .exactOptional(),
      client_capabilities: z
        .object({})
        .meta({
          description:
            "Dictionary containing details on features the client supports that are\nrelevant to the format of responses sent by the server.\n\n- `notification_settings_null`: Boolean for whether the\n  client can handle the current API with `null` values for\n  channel-level notification settings (which means the channel\n  is not customized and should inherit the user's global\n  notification settings for channel messages).\n  <br />\n  **Changes**: New in Zulip 2.1.0. In earlier Zulip releases,\n  channel-level notification settings were simple booleans.\n\n- `bulk_message_deletion`: Boolean for whether the client's\n  handler for the `delete_message` event type has been\n  updated to process the new bulk format (with a\n  `message_ids`, rather than a singleton `message_id`).\n  Otherwise, the server will send `delete_message` events\n  in a loop.\n  <br />\n  **Changes**: New in Zulip 3.0 (feature level 13). This\n  capability is for backwards-compatibility; it will be\n  required in a future server release.\n\n- `user_avatar_url_field_optional`: Boolean for whether the\n  client required avatar URLs for all users, or supports\n  using `GET /avatar/{user_id}` to access user avatars. If the\n  client has this capability, the server may skip sending a\n  `avatar_url` field in the `realm_user` at its sole discretion\n  to optimize network performance. This is an important optimization\n  in organizations with 10,000s of users.\n  <br />\n  **Changes**: New in Zulip 3.0 (feature level 18).\n\n- `stream_typing_notifications`: Boolean for whether the client\n  supports channel typing notifications.\n  <br />\n  **Changes**: New in Zulip 4.0 (feature level 58). This capability is\n  for backwards-compatibility; it will be required in a\n  future server release.\n\n- `user_settings_object`: Has no effect with modern servers. Previously,\n  this was a boolean for whether the client supported the modern\n  [`user_settings` event type](/api/get-events#user_settings-update) and\n  the top-level `user_settings` object in this endpoint's response.\n  <br />\n  **Changes**: Prior to Zulip 12.0 (feature level 439), if false, the\n  server would additionally send the legacy `update_global_notifications`\n  and `update_display_settings` event types, if requested.\n  <br />\n  New in Zulip 5.0 (feature level 89). Because the feature level 89 API\n  changes were merged together, clients could safely make a request with\n  this client capability, and also request all three event types\n  (`user_settings`, `update_display_settings`, and\n  `update_global_notifications`), and then use the `zulip_feature_level`\n  in this endpoint's response or the presence/absence of a `user_settings`\n  key to determine where to look for the data.\n\n- `linkifier_url_template`: Boolean for whether the client accepts\n  [linkifiers][help-linkifiers] that use [RFC 6570][rfc6570] compliant\n  URL templates for linkifying matches. If false or unset, then the\n  `realm_linkifiers` array in the `/register` response will be empty\n  if present, and no `realm_linkifiers` [events][events-linkifiers]\n  will be sent to the client.\n  <br />\n  **Changes**: New in Zulip 7.0 (feature level 176). This capability\n  is for backwards-compatibility.\n\n- `user_list_incomplete`: Boolean for whether the client supports not having an\n  incomplete user database. If true, then the `realm_users` array in the `register`\n  response will not include data for inaccessible users and clients of guest users will\n  not receive `realm_user op:add` events for newly created users that are not accessible\n  to the current user.\n  <br />\n  **Changes**: New in Zulip 8.0 (feature level 232). This\n  capability is for backwards-compatibility.\n\n- `include_deactivated_groups`: Boolean for whether the client can handle\n  deactivated user groups by themselves. If false, then the `realm_user_groups`\n  array in the `/register` response will only include active groups, and clients\n  will receive a `remove` event instead of an `update` event when a group is\n  deactivated, and an `add` event instead of an `update` event when a group is\n  reactivated. Additionally, when a deactivated user group is renamed, no\n  `update` event is sent to the client. Other `update` events for a\n  deactivated group, such as changes to its description and permission\n  settings, are still sent.\n  <br />\n  **Changes**: New in Zulip 10.0 (feature level 294). This\n  capability is for backwards-compatibility.\n\n- `archived_channels`: Boolean for whether the client supports processing\n  [archived channels](/help/archive-a-channel) in the `stream` and\n  `subscription` event types. If `false`, the server will not include data\n  related to archived channels in the `register` response or in events.\n  <br />\n  **Changes**: New in Zulip 10.0 (feature level 315). This allows clients to\n  access archived channels, without breaking backwards-compatibility for\n  existing clients.\n\n- `empty_topic_name`: Boolean for whether the client supports processing\n  the empty string as a topic name. Clients not declaring this capability\n  will be sent the value of `realm_empty_topic_display_name` found in the\n  [POST /register](/api/register-queue) response instead of the empty string\n  wherever topic names appear in the register response or events involving\n  topic names.\n  <br/>\n  **Changes**: New in Zulip 10.0 (feature level 334). Previously,\n  the empty string was not a valid topic name.\n\n- `simplified_presence_events`: Boolean for whether the client supports\n  receiving the [`presence` event type](/api/get-events#presence) with\n  user presence data in the modern format. If true, the server will\n  send these events with the `presences` field that has the user presence\n  data in the modern format. Otherwise, these event will contain fields\n  with legacy format user presence data.\n  <br />\n  **Changes**: New in Zulip 11.0 (feature level 419).\n\n- `individual_emoji_changes`: Boolean for whether the client supports\n  receiving the [`realm_emoji/add` and `realm_emoji/edit` event\n  types](/api/get-events#realm_emoji-add). If true, the server will\n  send individual `realm_emoji/add` events when a custom emoji is\n  added, and `realm_emoji/edit` events when a custom emoji's\n  properties are changed (e.g., deactivated). Otherwise, the server\n  will send the legacy `realm_emoji/update` event containing all\n  custom emoji for the organization.\n  <br />\n  **Changes**: New in Zulip 12.0 (feature level 491).\n\n[help-linkifiers]: /help/add-a-custom-linkifier\n[rfc6570]: https://www.rfc-editor.org/rfc/rfc6570.html\n[events-linkifiers]: /api/get-events#realm_linkifiers\n",
          examples: [{ notification_settings_null: true }],
        })
        .exactOptional(),
      fetch_event_types: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description:
            'Same as the `event_types` parameter except that the values in\n`fetch_event_types` are used to fetch initial data. If\n`fetch_event_types` is not provided, `event_types` is used and if\n`event_types` is not provided, this parameter defaults to `null`.\n\nEvent types not supported by the server are ignored, in order to simplify\nthe implementation of client apps that support multiple server versions.\n',
          examples: [['message']],
        })
        .exactOptional(),
      narrow: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ),
        )
        .default([])
        .meta({
          description:
            'A JSON-encoded array of arrays of length 2 indicating the\n[narrow filter(s)](/api/construct-narrow) for which you\'d\nlike to receive events for.\n\nFor example, to receive events for direct messages (including\ngroup direct messages) received by the user, one can use\n`"narrow": [["is", "dm"]]`.\n\nUnlike the API for [fetching messages](/api/get-messages),\nthis narrow parameter is simply a filter on messages that the\nuser receives through their channel subscriptions (or because\nthey are a recipient of a direct message).\n\nThis means that a client that requests a `narrow` filter of\n`[["channel", "Denmark"]]` will receive events for new messages\nsent to that channel while the user is subscribed to that\nchannel. The client will not receive any message events at all\nif the user is not subscribed to `"Denmark"`.\n\nNewly created bot users are not usually subscribed to any\nchannels, so bots using this API need to be\n[subscribed](/api/subscribe) to any channels whose messages\nyou\'d like them to process using this endpoint.\n\nSee the `all_public_streams` parameter for how to process all\npublic channel messages in an organization.\n\n**Changes**: See [changes section](/api/construct-narrow#changes)\nof search/narrow filter documentation.\n',
          examples: [[['channel', 'Denmark']]],
        })
        .exactOptional(),
      idle_queue_timeout: z
        .union([
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          ),
          z.literal('mobile'),
        ])
        .meta({
          description:
            'At least how long (in seconds) the server should keep the event\nqueue alive when the client is not polling. If the client does\nnot poll before this timeout, the queue will eventually be\ngarbage-collected.\n\nAlternatively, the string `"mobile"` can be passed to use the\nserver\'s recommended timeout for mobile clients. This is\ncurrently 12 hours, but may change in the future.\n\nIf not specified, the server uses a default of 10 minutes. The\nmaximum allowed value is 7 days.\n\n**Changes**: New in Zulip 12.0 (feature level 481).\n',
          examples: [3600],
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
