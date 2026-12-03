import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const meetingsHandler = new Hono()
  .get(
    '/meetings/:meetingId',
    sValidator(
      'param',
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          occurrence_id: v.string(),
          show_previous_occurrences: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/meetings/:meetingId',
    sValidator(
      'param',
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          occurrence_id: v.string(),
          schedule_for_reminder: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          cancel_meeting_reminder: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/meetings/:meetingId',
    sValidator(
      'param',
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ occurrence_id: v.string() }))),
    sValidator(
      'json',
      v.intersect([
        v.partial(
          v.object({
            schedule_for: v.pipe(
              v.string(),
              v.description('Email or userId if you want to schedule meeting for another user.'),
            ),
          }),
        ),
        v.pipe(
          v.pipe(
            v.object({
              agenda: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(2000)),
                  v.description('Meeting description.'),
                ),
              ),
              duration: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Meeting duration (minutes). Used for scheduled meetings only.'),
                ),
              ),
              password: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(10)),
                  v.description(
                    'Meeting passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
                  ),
                ),
              ),
              recurrence: v.optional(
                v.pipe(
                  v.object({
                    end_date_time: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description(
                          'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                        ),
                      ),
                    ),
                    end_times: v.pipe(
                      v.optional(v.pipe(v.number(), v.integer(), v.maxValue(365)), 1),
                      v.description(
                        'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
                      ),
                    ),
                    monthly_day: v.pipe(
                      v.optional(v.pipe(v.number(), v.integer()), 1),
                      v.description(
                        "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                      ),
                    ),
                    monthly_week: v.optional(
                      v.pipe(
                        v.union([
                          v.literal(-1),
                          v.literal(1),
                          v.literal(2),
                          v.literal(3),
                          v.literal(4),
                        ]),
                        v.description(
                          "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                        ),
                      ),
                    ),
                    monthly_week_day: v.optional(
                      v.pipe(
                        v.union([
                          v.literal(1),
                          v.literal(2),
                          v.literal(3),
                          v.literal(4),
                          v.literal(5),
                          v.literal(6),
                          v.literal(7),
                        ]),
                        v.description(
                          "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                        ),
                      ),
                    ),
                    repeat_interval: v.optional(
                      v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
                        ),
                      ),
                    ),
                    type: v.pipe(
                      v.union([v.literal(1), v.literal(2), v.literal(3)]),
                      v.description(
                        'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
                      ),
                    ),
                    weekly_days: v.pipe(
                      v.optional(v.picklist(['1', '2', '3', '4', '5', '6', '7']), '1'),
                      v.description(
                        'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
                      ),
                    ),
                  }),
                  v.description(
                    'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
                  ),
                ),
              ),
              settings: v.optional(
                v.intersect([
                  v.pipe(
                    v.object({
                      allow_multiple_devices: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                          ),
                        ),
                      ),
                      alternative_hosts: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
                          ),
                        ),
                      ),
                      alternative_hosts_email_notification: v.pipe(
                        v.optional(v.boolean(), true),
                        v.description(
                          'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
                        ),
                      ),
                      approval_type: v.pipe(
                        v.optional(v.union([v.literal(0), v.literal(1), v.literal(2)]), 2),
                        v.description(
                          'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                        ),
                      ),
                      approved_or_denied_countries_or_regions: v.optional(
                        v.pipe(
                          v.partial(
                            v.object({
                              approved_list: v.pipe(
                                v.array(v.string()),
                                v.description(
                                  'List of countries/regions from where participants can join this meeting. ',
                                ),
                              ),
                              denied_list: v.pipe(
                                v.array(v.string()),
                                v.description(
                                  'List of countries/regions from where participants can not join this meeting. ',
                                ),
                              ),
                              enable: v.pipe(
                                v.boolean(),
                                v.description(
                                  '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                                ),
                              ),
                              method: v.pipe(
                                v.picklist(['approve', 'deny']),
                                v.description(
                                  'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                                ),
                              ),
                            }),
                          ),
                          v.description(
                            'Approve or block users from specific regions/countries from joining this meeting. \n',
                          ),
                        ),
                      ),
                      audio: v.pipe(
                        v.optional(v.picklist(['both', 'telephony', 'voip']), 'both'),
                        v.description(
                          'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
                        ),
                      ),
                      authentication_domains: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
                          ),
                        ),
                      ),
                      authentication_exception: v.optional(
                        v.pipe(
                          v.array(
                            v.partial(
                              v.object({
                                email: v.pipe(
                                  v.pipe(v.string(), v.email()),
                                  v.description('Email address of the participant.'),
                                ),
                                name: v.pipe(v.string(), v.description('Name of the participant.')),
                              }),
                            ),
                          ),
                          v.description(
                            'The participants added here will receive unique meeting invite links and bypass authentication.',
                          ),
                        ),
                      ),
                      authentication_name: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                          ),
                        ),
                      ),
                      authentication_option: v.optional(
                        v.pipe(v.string(), v.description('Meeting authentication option id.')),
                      ),
                      auto_recording: v.pipe(
                        v.optional(v.picklist(['local', 'cloud', 'none']), 'none'),
                        v.description(
                          'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                        ),
                      ),
                      breakout_room: v.optional(
                        v.pipe(
                          v.partial(
                            v.object({
                              enable: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                                ),
                              ),
                              rooms: v.pipe(
                                v.array(
                                  v.partial(
                                    v.object({
                                      name: v.pipe(
                                        v.string(),
                                        v.description('Name of the breakout room.'),
                                      ),
                                      participants: v.pipe(
                                        v.array(v.string()),
                                        v.description(
                                          'Email addresses of the participants who are to be assigned to the breakout room.',
                                        ),
                                      ),
                                    }),
                                  ),
                                ),
                                v.description('Create room(s).'),
                              ),
                            }),
                          ),
                          v.description(
                            'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
                          ),
                        ),
                      ),
                      close_registration: v.pipe(
                        v.optional(v.boolean(), false),
                        v.description('Close registration after event date'),
                      ),
                      cn_meeting: v.pipe(
                        v.optional(v.boolean(), false),
                        v.description('Host meeting in China.'),
                      ),
                      contact_email: v.optional(
                        v.pipe(v.string(), v.description('Contact email for registration')),
                      ),
                      contact_name: v.optional(
                        v.pipe(v.string(), v.description('Contact name for registration')),
                      ),
                      custom_keys: v.optional(
                        v.pipe(
                          v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  key: v.pipe(
                                    v.pipe(v.string(), v.maxCodePoints(64)),
                                    v.description('Custom key associated with the user.'),
                                  ),
                                  value: v.pipe(
                                    v.pipe(v.string(), v.maxCodePoints(256)),
                                    v.description(
                                      'Value of the custom key associated with the user.',
                                    ),
                                  ),
                                }),
                              ),
                            ),
                            v.maxLength(10),
                          ),
                          v.description('Custom keys and values assigned to the meeting.'),
                        ),
                      ),
                      encryption_type: v.optional(
                        v.pipe(
                          v.picklist(['enhanced_encryption', 'e2ee']),
                          v.description(
                            'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                          ),
                        ),
                      ),
                      enforce_login: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                          ),
                        ),
                      ),
                      enforce_login_domains: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                          ),
                        ),
                      ),
                      global_dial_in_countries: v.optional(
                        v.pipe(
                          v.array(v.string()),
                          v.description('List of global dial-in countries'),
                        ),
                      ),
                      global_dial_in_numbers: v.optional(
                        v.pipe(
                          v.array(
                            v.partial(
                              v.object({
                                city: v.pipe(
                                  v.string(),
                                  v.description(
                                    'City of the number, if any. For example, Chicago.',
                                  ),
                                ),
                                country: v.pipe(
                                  v.string(),
                                  v.description('Country code. For example, BR.'),
                                ),
                                country_name: v.pipe(
                                  v.string(),
                                  v.description('Full name of country. For example, Brazil.'),
                                ),
                                number: v.pipe(
                                  v.string(),
                                  v.description('Phone number. For example, +1 2332357613.'),
                                ),
                                type: v.pipe(
                                  v.picklist(['toll', 'tollfree']),
                                  v.description('Type of number. '),
                                ),
                              }),
                            ),
                          ),
                          v.description('Global Dial-in Countries/Regions'),
                        ),
                      ),
                      host_video: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description('Start video when the host joins the meeting.'),
                        ),
                      ),
                      in_meeting: v.pipe(
                        v.optional(v.boolean(), false),
                        v.description('Host meeting in India.'),
                      ),
                      jbh_time: v.optional(
                        v.pipe(
                          v.union([v.literal(0), v.literal(5), v.literal(10)]),
                          v.description(
                            'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
                          ),
                        ),
                      ),
                      join_before_host: v.pipe(
                        v.optional(v.boolean(), false),
                        v.description(
                          'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
                        ),
                      ),
                      language_interpretation: v.optional(
                        v.partial(
                          v.object({
                            enable: v.boolean(),
                            interpreters: v.pipe(
                              v.array(
                                v.partial(
                                  v.object({
                                    email: v.pipe(
                                      v.pipe(v.string(), v.email()),
                                      v.description('Email address of the interpreter.'),
                                    ),
                                    languages: v.pipe(
                                      v.string(),
                                      v.description(
                                        'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                                      ),
                                    ),
                                  }),
                                ),
                              ),
                              v.description('Information associated with the interpreter.'),
                            ),
                          }),
                        ),
                      ),
                      meeting_authentication: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description('`true`- Only authenticated users can join meetings.'),
                        ),
                      ),
                      mute_upon_entry: v.pipe(
                        v.optional(v.boolean(), false),
                        v.description('Mute participants upon entry.'),
                      ),
                      participant_video: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description('Start video when participants join the meeting.'),
                        ),
                      ),
                      registrants_confirmation_email: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Send confirmation email to registrants upon successful registration.',
                          ),
                        ),
                      ),
                      registrants_email_notification: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                          ),
                        ),
                      ),
                      registration_type: v.pipe(
                        v.optional(v.union([v.literal(1), v.literal(2), v.literal(3)]), 1),
                        v.description(
                          'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
                        ),
                      ),
                      show_share_button: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                          ),
                        ),
                      ),
                      use_pmi: v.pipe(
                        v.optional(v.boolean(), false),
                        v.description(
                          'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
                        ),
                      ),
                      waiting_room: v.pipe(
                        v.optional(v.boolean(), false),
                        v.description('Enable waiting room'),
                      ),
                      watermark: v.pipe(
                        v.optional(v.boolean(), false),
                        v.description('Add watermark when viewing a shared screen.'),
                      ),
                    }),
                    v.description('Meeting settings.'),
                  ),
                  v.partial(
                    v.object({
                      registrants_confirmation_email: v.pipe(
                        v.boolean(),
                        v.description('Send confirmation Email to Registrants'),
                      ),
                    }),
                  ),
                ]),
              ),
              start_time: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    "Meeting start time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss'Z'\", always use GMT time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss\", you should use local time and  specify the time zone. Only used for scheduled meetings and recurring meetings with a fixed time.",
                  ),
                ),
              ),
              template_id: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Unique identifier of the meeting template. \n\nUse this field if you would like to [schedule the meeting from a meeting template](https://support.zoom.us/hc/en-us/articles/360036559151-Meeting-templates#h_86f06cff-0852-4998-81c5-c83663c176fb). You can retrieve the value of this field by calling the [List meeting templates]() API.',
                  ),
                ),
              ),
              timezone: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
                  ),
                ),
              ),
              topic: v.optional(v.pipe(v.string(), v.description('Meeting topic.'))),
              tracking_fields: v.optional(
                v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        field: v.pipe(v.string(), v.description('Tracking fields type')),
                        value: v.pipe(v.string(), v.description('Tracking fields value')),
                      }),
                    ),
                  ),
                  v.description('Tracking fields'),
                ),
              ),
              type: v.pipe(
                v.optional(v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(8)]), 2),
                v.description(
                  'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with a fixed time.',
                ),
              ),
            }),
            v.description('Base object for sessions.'),
          ),
          v.description('Meeting object'),
        ),
      ]),
    ),
    sValidator(
      'form',
      v.intersect([
        v.partial(
          v.object({
            schedule_for: v.pipe(
              v.string(),
              v.description('Email or userId if you want to schedule meeting for another user.'),
            ),
          }),
        ),
        v.pipe(
          v.pipe(
            v.object({
              agenda: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(2000)),
                  v.description('Meeting description.'),
                ),
              ),
              duration: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.description('Meeting duration (minutes). Used for scheduled meetings only.'),
                ),
              ),
              password: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(10)),
                  v.description(
                    'Meeting passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
                  ),
                ),
              ),
              recurrence: v.optional(
                v.pipe(
                  v.object({
                    end_date_time: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description(
                          'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                        ),
                      ),
                    ),
                    end_times: v.pipe(
                      v.optional(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', maximum: 365 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.maxValue(365),
                        ),
                        '1',
                      ),
                      v.description(
                        'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
                      ),
                      v.metadata({ default: 1 }),
                    ),
                    monthly_day: v.pipe(
                      v.optional(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        '1',
                      ),
                      v.description(
                        "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                      ),
                      v.metadata({ default: 1 }),
                    ),
                    monthly_week: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', enum: [-1, 1, 2, 3, 4] }),
                          v.transform((input) => Number(input)),
                          v.union([
                            v.literal(-1),
                            v.literal(1),
                            v.literal(2),
                            v.literal(3),
                            v.literal(4),
                          ]),
                        ),
                        v.description(
                          "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                        ),
                      ),
                    ),
                    monthly_week_day: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', enum: [1, 2, 3, 4, 5, 6, 7] }),
                          v.transform((input) => Number(input)),
                          v.union([
                            v.literal(1),
                            v.literal(2),
                            v.literal(3),
                            v.literal(4),
                            v.literal(5),
                            v.literal(6),
                            v.literal(7),
                          ]),
                        ),
                        v.description(
                          "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                        ),
                      ),
                    ),
                    repeat_interval: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.description(
                          'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
                        ),
                      ),
                    ),
                    type: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', enum: [1, 2, 3] }),
                        v.transform((input) => Number(input)),
                        v.union([v.literal(1), v.literal(2), v.literal(3)]),
                      ),
                      v.description(
                        'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
                      ),
                    ),
                    weekly_days: v.pipe(
                      v.optional(v.picklist(['1', '2', '3', '4', '5', '6', '7']), '1'),
                      v.description(
                        'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
                      ),
                    ),
                  }),
                  v.description(
                    'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
                  ),
                ),
              ),
              settings: v.optional(
                v.intersect([
                  v.pipe(
                    v.object({
                      allow_multiple_devices: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                          ),
                        ),
                      ),
                      alternative_hosts: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
                          ),
                        ),
                      ),
                      alternative_hosts_email_notification: v.pipe(
                        v.optional(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          'true',
                        ),
                        v.description(
                          'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
                        ),
                      ),
                      approval_type: v.pipe(
                        v.optional(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer', enum: [0, 1, 2] }),
                            v.transform((input) => Number(input)),
                            v.union([v.literal(0), v.literal(1), v.literal(2)]),
                          ),
                          '2',
                        ),
                        v.description(
                          'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                        ),
                        v.metadata({ default: 2 }),
                      ),
                      approved_or_denied_countries_or_regions: v.optional(
                        v.pipe(
                          v.partial(
                            v.object({
                              approved_list: v.pipe(
                                v.pipe(
                                  v.unknown(),
                                  v.transform((input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  ),
                                  v.array(v.string()),
                                ),
                                v.description(
                                  'List of countries/regions from where participants can join this meeting. ',
                                ),
                              ),
                              denied_list: v.pipe(
                                v.pipe(
                                  v.unknown(),
                                  v.transform((input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  ),
                                  v.array(v.string()),
                                ),
                                v.description(
                                  'List of countries/regions from where participants can not join this meeting. ',
                                ),
                              ),
                              enable: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                  v.transform((input) =>
                                    /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  ),
                                ),
                                v.description(
                                  '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                                ),
                              ),
                              method: v.pipe(
                                v.picklist(['approve', 'deny']),
                                v.description(
                                  'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                                ),
                              ),
                            }),
                          ),
                          v.description(
                            'Approve or block users from specific regions/countries from joining this meeting. \n',
                          ),
                        ),
                      ),
                      audio: v.pipe(
                        v.optional(v.picklist(['both', 'telephony', 'voip']), 'both'),
                        v.description(
                          'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
                        ),
                      ),
                      authentication_domains: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
                          ),
                        ),
                      ),
                      authentication_exception: v.optional(
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.partial(
                                v.object({
                                  email: v.pipe(
                                    v.pipe(v.string(), v.email()),
                                    v.description('Email address of the participant.'),
                                  ),
                                  name: v.pipe(
                                    v.string(),
                                    v.description('Name of the participant.'),
                                  ),
                                }),
                              ),
                            ),
                          ),
                          v.description(
                            'The participants added here will receive unique meeting invite links and bypass authentication.',
                          ),
                        ),
                      ),
                      authentication_name: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                          ),
                        ),
                      ),
                      authentication_option: v.optional(
                        v.pipe(v.string(), v.description('Meeting authentication option id.')),
                      ),
                      auto_recording: v.pipe(
                        v.optional(v.picklist(['local', 'cloud', 'none']), 'none'),
                        v.description(
                          'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                        ),
                      ),
                      breakout_room: v.optional(
                        v.pipe(
                          v.partial(
                            v.object({
                              enable: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                  v.transform((input) =>
                                    /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  ),
                                ),
                                v.description(
                                  'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                                ),
                              ),
                              rooms: v.pipe(
                                v.pipe(
                                  v.unknown(),
                                  v.transform((input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  ),
                                  v.array(
                                    v.partial(
                                      v.object({
                                        name: v.pipe(
                                          v.string(),
                                          v.description('Name of the breakout room.'),
                                        ),
                                        participants: v.pipe(
                                          v.pipe(
                                            v.unknown(),
                                            v.transform((input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            ),
                                            v.array(v.string()),
                                          ),
                                          v.description(
                                            'Email addresses of the participants who are to be assigned to the breakout room.',
                                          ),
                                        ),
                                      }),
                                    ),
                                  ),
                                ),
                                v.description('Create room(s).'),
                              ),
                            }),
                          ),
                          v.description(
                            'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
                          ),
                        ),
                      ),
                      close_registration: v.pipe(
                        v.optional(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          'false',
                        ),
                        v.description('Close registration after event date'),
                      ),
                      cn_meeting: v.pipe(
                        v.optional(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          'false',
                        ),
                        v.description('Host meeting in China.'),
                      ),
                      contact_email: v.optional(
                        v.pipe(v.string(), v.description('Contact email for registration')),
                      ),
                      contact_name: v.optional(
                        v.pipe(v.string(), v.description('Contact name for registration')),
                      ),
                      custom_keys: v.optional(
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.partial(
                                v.object({
                                  key: v.pipe(
                                    v.pipe(v.string(), v.maxCodePoints(64)),
                                    v.description('Custom key associated with the user.'),
                                  ),
                                  value: v.pipe(
                                    v.pipe(v.string(), v.maxCodePoints(256)),
                                    v.description(
                                      'Value of the custom key associated with the user.',
                                    ),
                                  ),
                                }),
                              ),
                            ),
                            v.maxLength(10),
                          ),
                          v.description('Custom keys and values assigned to the meeting.'),
                        ),
                      ),
                      encryption_type: v.optional(
                        v.pipe(
                          v.picklist(['enhanced_encryption', 'e2ee']),
                          v.description(
                            'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                          ),
                        ),
                      ),
                      enforce_login: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                          ),
                        ),
                      ),
                      enforce_login_domains: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                          ),
                        ),
                      ),
                      global_dial_in_countries: v.optional(
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.string()),
                          ),
                          v.description('List of global dial-in countries'),
                        ),
                      ),
                      global_dial_in_numbers: v.optional(
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.partial(
                                v.object({
                                  city: v.pipe(
                                    v.string(),
                                    v.description(
                                      'City of the number, if any. For example, Chicago.',
                                    ),
                                  ),
                                  country: v.pipe(
                                    v.string(),
                                    v.description('Country code. For example, BR.'),
                                  ),
                                  country_name: v.pipe(
                                    v.string(),
                                    v.description('Full name of country. For example, Brazil.'),
                                  ),
                                  number: v.pipe(
                                    v.string(),
                                    v.description('Phone number. For example, +1 2332357613.'),
                                  ),
                                  type: v.pipe(
                                    v.picklist(['toll', 'tollfree']),
                                    v.description('Type of number. '),
                                  ),
                                }),
                              ),
                            ),
                          ),
                          v.description('Global Dial-in Countries/Regions'),
                        ),
                      ),
                      host_video: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description('Start video when the host joins the meeting.'),
                        ),
                      ),
                      in_meeting: v.pipe(
                        v.optional(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          'false',
                        ),
                        v.description('Host meeting in India.'),
                      ),
                      jbh_time: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer', enum: [0, 5, 10] }),
                            v.transform((input) => Number(input)),
                            v.union([v.literal(0), v.literal(5), v.literal(10)]),
                          ),
                          v.description(
                            'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
                          ),
                        ),
                      ),
                      join_before_host: v.pipe(
                        v.optional(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          'false',
                        ),
                        v.description(
                          'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
                        ),
                      ),
                      language_interpretation: v.optional(
                        v.partial(
                          v.object({
                            enable: v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                            interpreters: v.pipe(
                              v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(
                                  v.partial(
                                    v.object({
                                      email: v.pipe(
                                        v.pipe(v.string(), v.email()),
                                        v.description('Email address of the interpreter.'),
                                      ),
                                      languages: v.pipe(
                                        v.string(),
                                        v.description(
                                          'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                                        ),
                                      ),
                                    }),
                                  ),
                                ),
                              ),
                              v.description('Information associated with the interpreter.'),
                            ),
                          }),
                        ),
                      ),
                      meeting_authentication: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description('`true`- Only authenticated users can join meetings.'),
                        ),
                      ),
                      mute_upon_entry: v.pipe(
                        v.optional(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          'false',
                        ),
                        v.description('Mute participants upon entry.'),
                      ),
                      participant_video: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description('Start video when participants join the meeting.'),
                        ),
                      ),
                      registrants_confirmation_email: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            'Send confirmation email to registrants upon successful registration.',
                          ),
                        ),
                      ),
                      registrants_email_notification: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                          ),
                        ),
                      ),
                      registration_type: v.pipe(
                        v.optional(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer', enum: [1, 2, 3] }),
                            v.transform((input) => Number(input)),
                            v.union([v.literal(1), v.literal(2), v.literal(3)]),
                          ),
                          '1',
                        ),
                        v.description(
                          'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
                        ),
                        v.metadata({ default: 1 }),
                      ),
                      show_share_button: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                          ),
                        ),
                      ),
                      use_pmi: v.pipe(
                        v.optional(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          'false',
                        ),
                        v.description(
                          'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
                        ),
                      ),
                      waiting_room: v.pipe(
                        v.optional(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          'false',
                        ),
                        v.description('Enable waiting room'),
                      ),
                      watermark: v.pipe(
                        v.optional(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          'false',
                        ),
                        v.description('Add watermark when viewing a shared screen.'),
                      ),
                    }),
                    v.description('Meeting settings.'),
                  ),
                  v.partial(
                    v.object({
                      registrants_confirmation_email: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description('Send confirmation Email to Registrants'),
                      ),
                    }),
                  ),
                ]),
              ),
              start_time: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    "Meeting start time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss'Z'\", always use GMT time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss\", you should use local time and  specify the time zone. Only used for scheduled meetings and recurring meetings with a fixed time.",
                  ),
                ),
              ),
              template_id: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Unique identifier of the meeting template. \n\nUse this field if you would like to [schedule the meeting from a meeting template](https://support.zoom.us/hc/en-us/articles/360036559151-Meeting-templates#h_86f06cff-0852-4998-81c5-c83663c176fb). You can retrieve the value of this field by calling the [List meeting templates]() API.',
                  ),
                ),
              ),
              timezone: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
                  ),
                ),
              ),
              topic: v.optional(v.pipe(v.string(), v.description('Meeting topic.'))),
              tracking_fields: v.optional(
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.partial(
                        v.object({
                          field: v.pipe(v.string(), v.description('Tracking fields type')),
                          value: v.pipe(v.string(), v.description('Tracking fields value')),
                        }),
                      ),
                    ),
                  ),
                  v.description('Tracking fields'),
                ),
              ),
              type: v.pipe(
                v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', enum: [1, 2, 3, 8] }),
                    v.transform((input) => Number(input)),
                    v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(8)]),
                  ),
                  '2',
                ),
                v.description(
                  'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with a fixed time.',
                ),
                v.metadata({ default: 2 }),
              ),
            }),
            v.description('Base object for sessions.'),
          ),
          v.description('Meeting object'),
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/meetings/:meetingId/batch_polls',
    sValidator('param', v.object({ meetingId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          questions: v.array(
            v.partial(
              v.object({
                answers: v.pipe(
                  v.array(v.string()),
                  v.description('Possible answers for the question.'),
                ),
                name: v.pipe(v.string(), v.description('Name of the question.')),
                type: v.pipe(
                  v.picklist(['single', 'multiple']),
                  v.description(
                    'Question type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                  ),
                ),
              }),
            ),
          ),
          title: v.pipe(v.string(), v.description('Meeting Poll Title.')),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          questions: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  answers: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.string()),
                    ),
                    v.description('Possible answers for the question.'),
                  ),
                  name: v.pipe(v.string(), v.description('Name of the question.')),
                  type: v.pipe(
                    v.picklist(['single', 'multiple']),
                    v.description(
                      'Question type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                    ),
                  ),
                }),
              ),
            ),
          ),
          title: v.pipe(v.string(), v.description('Meeting Poll Title.')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/invitation',
    sValidator(
      'param',
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/livestream',
    sValidator('param', v.object({ meetingId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/meetings/:meetingId/livestream',
    sValidator(
      'param',
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          page_url: v.optional(
            v.pipe(
              v.pipe(v.string(), v.url(), v.maxCodePoints(1024)),
              v.description('The livestream page URL.'),
            ),
          ),
          stream_key: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(512)),
            v.description('Stream name and key.'),
          ),
          stream_url: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.description('Streaming URL.'),
          ),
        }),
        v.description('Meeting live stream.'),
      ),
    ),
    sValidator(
      'form',
      v.pipe(
        v.object({
          page_url: v.optional(
            v.pipe(
              v.pipe(v.string(), v.url(), v.maxCodePoints(1024)),
              v.description('The livestream page URL.'),
            ),
          ),
          stream_key: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(512)),
            v.description('Stream name and key.'),
          ),
          stream_url: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.description('Streaming URL.'),
          ),
        }),
        v.description('Meeting live stream.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/meetings/:meetingId/livestream/status',
    sValidator(
      'param',
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            action: v.pipe(
              v.picklist(['start', 'stop']),
              v.description(
                'Update the status of a livestream.\n\nThe value can be one of the following:<br>\n`start`: Start a live stream. <br>\n`stop`: Stop an ongoing live stream.',
              ),
            ),
            settings: v.pipe(
              v.partial(
                v.object({
                  active_speaker_name: v.pipe(
                    v.boolean(),
                    v.description('Display the name of the active speaker during a live stream.'),
                  ),
                  display_name: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                    v.description('Display name of the live stream.'),
                  ),
                }),
              ),
              v.description(
                'Update the settings of a live streaming session. The settings can only be updated for a live stream that has been stopped. You can not update the settings of an ongoing live stream.',
              ),
            ),
          }),
        ),
        v.description('Meeting live stream status.'),
      ),
    ),
    sValidator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            action: v.pipe(
              v.picklist(['start', 'stop']),
              v.description(
                'Update the status of a livestream.\n\nThe value can be one of the following:<br>\n`start`: Start a live stream. <br>\n`stop`: Stop an ongoing live stream.',
              ),
            ),
            settings: v.pipe(
              v.partial(
                v.object({
                  active_speaker_name: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Display the name of the active speaker during a live stream.'),
                  ),
                  display_name: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                    v.description('Display name of the live stream.'),
                  ),
                }),
              ),
              v.description(
                'Update the settings of a live streaming session. The settings can only be updated for a live stream that has been stopped. You can not update the settings of an ongoing live stream.',
              ),
            ),
          }),
        ),
        v.description('Meeting live stream status.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/polls',
    sValidator(
      'param',
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/meetings/:meetingId/polls',
    sValidator(
      'param',
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            questions: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    answers: v.pipe(v.array(v.string()), v.description('Answers to the questions')),
                    name: v.pipe(
                      v.string(),
                      v.description('Question to be asked to the attendees.'),
                    ),
                    type: v.pipe(
                      v.picklist(['single', 'multiple']),
                      v.description(
                        'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                      ),
                    ),
                  }),
                ),
              ),
              v.description('Array of Polls'),
            ),
            title: v.pipe(v.string(), v.description('Title for the poll.')),
          }),
        ),
        v.description('Poll'),
      ),
    ),
    sValidator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            questions: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.partial(
                    v.object({
                      answers: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.string()),
                        ),
                        v.description('Answers to the questions'),
                      ),
                      name: v.pipe(
                        v.string(),
                        v.description('Question to be asked to the attendees.'),
                      ),
                      type: v.pipe(
                        v.picklist(['single', 'multiple']),
                        v.description(
                          'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                        ),
                      ),
                    }),
                  ),
                ),
              ),
              v.description('Array of Polls'),
            ),
            title: v.pipe(v.string(), v.description('Title for the poll.')),
          }),
        ),
        v.description('Poll'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/polls/:pollId',
    sValidator(
      'param',
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        pollId: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/meetings/:meetingId/polls/:pollId',
    sValidator(
      'param',
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        pollId: v.string(),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            questions: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    answers: v.pipe(v.array(v.string()), v.description('Answers to the questions')),
                    name: v.pipe(
                      v.string(),
                      v.description('Question to be asked to the attendees.'),
                    ),
                    type: v.pipe(
                      v.picklist(['single', 'multiple']),
                      v.description(
                        'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                      ),
                    ),
                  }),
                ),
              ),
              v.description('Array of Polls'),
            ),
            title: v.pipe(v.string(), v.description('Title for the poll.')),
          }),
        ),
        v.description('Poll'),
      ),
    ),
    sValidator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            questions: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.partial(
                    v.object({
                      answers: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.string()),
                        ),
                        v.description('Answers to the questions'),
                      ),
                      name: v.pipe(
                        v.string(),
                        v.description('Question to be asked to the attendees.'),
                      ),
                      type: v.pipe(
                        v.picklist(['single', 'multiple']),
                        v.description(
                          'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                        ),
                      ),
                    }),
                  ),
                ),
              ),
              v.description('Array of Polls'),
            ),
            title: v.pipe(v.string(), v.description('Title for the poll.')),
          }),
        ),
        v.description('Poll'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/meetings/:meetingId/polls/:pollId',
    sValidator(
      'param',
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        pollId: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/recordings',
    sValidator('param', v.object({ meetingId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          include_fields: v.string(),
          ttl: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 604800 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(604800),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/meetings/:meetingId/recordings',
    sValidator('param', v.object({ meetingId: v.string() })),
    sValidator('query', v.object({ action: v.optional(v.picklist(['trash', 'delete']), 'trash') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/recordings/registrants',
    sValidator(
      'param',
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        status: v.optional(v.picklist(['pending', 'approved', 'denied']), 'approved'),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 300 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(300),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        page_number: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        next_page_token: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/meetings/:meetingId/recordings/registrants',
    sValidator(
      'param',
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.pipe(
          v.object({
            address: v.optional(v.pipe(v.string(), v.description("Registrant's address."))),
            city: v.optional(v.pipe(v.string(), v.description("Registrant's city."))),
            comments: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'A field that allows registrants to provide any questions or comments that they might have.',
                ),
              ),
            ),
            country: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                ),
              ),
            ),
            custom_questions: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.partial(v.object({ title: v.string(), value: v.string() })),
                    v.description('Custom Question.'),
                  ),
                ),
                v.description('Custom questions.'),
              ),
            ),
            email: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(128)),
              v.description('A valid email address of the registrant.'),
            ),
            first_name: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(64)),
              v.description("Registrant's first name."),
            ),
            industry: v.optional(v.pipe(v.string(), v.description("Registrant's Industry."))),
            job_title: v.optional(v.pipe(v.string(), v.description("Registrant's job title."))),
            last_name: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(64)),
                v.description("Registrant's last name."),
              ),
            ),
            no_of_employees: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                ),
              ),
            ),
            org: v.optional(v.pipe(v.string(), v.description("Registrant's Organization."))),
            phone: v.optional(v.pipe(v.string(), v.description("Registrant's Phone number."))),
            purchasing_time_frame: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                ),
              ),
            ),
            role_in_purchase_process: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                ),
              ),
            ),
            state: v.optional(v.pipe(v.string(), v.description("Registrant's State/Province."))),
            zip: v.optional(v.pipe(v.string(), v.description("Registrant's Zip/Postal Code."))),
          }),
          v.description('Registrant base object.'),
        ),
        v.description(' Registrant.'),
      ),
    ),
    sValidator(
      'form',
      v.pipe(
        v.pipe(
          v.object({
            address: v.optional(v.pipe(v.string(), v.description("Registrant's address."))),
            city: v.optional(v.pipe(v.string(), v.description("Registrant's city."))),
            comments: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'A field that allows registrants to provide any questions or comments that they might have.',
                ),
              ),
            ),
            country: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                ),
              ),
            ),
            custom_questions: v.optional(
              v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.partial(v.object({ title: v.string(), value: v.string() })),
                      v.description('Custom Question.'),
                    ),
                  ),
                ),
                v.description('Custom questions.'),
              ),
            ),
            email: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(128)),
              v.description('A valid email address of the registrant.'),
            ),
            first_name: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(64)),
              v.description("Registrant's first name."),
            ),
            industry: v.optional(v.pipe(v.string(), v.description("Registrant's Industry."))),
            job_title: v.optional(v.pipe(v.string(), v.description("Registrant's job title."))),
            last_name: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(64)),
                v.description("Registrant's last name."),
              ),
            ),
            no_of_employees: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                ),
              ),
            ),
            org: v.optional(v.pipe(v.string(), v.description("Registrant's Organization."))),
            phone: v.optional(v.pipe(v.string(), v.description("Registrant's Phone number."))),
            purchasing_time_frame: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                ),
              ),
            ),
            role_in_purchase_process: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                ),
              ),
            ),
            state: v.optional(v.pipe(v.string(), v.description("Registrant's State/Province."))),
            zip: v.optional(v.pipe(v.string(), v.description("Registrant's Zip/Postal Code."))),
          }),
          v.description('Registrant base object.'),
        ),
        v.description(' Registrant.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/recordings/registrants/questions',
    sValidator('param', v.object({ meetingId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/meetings/:meetingId/recordings/registrants/questions',
    sValidator('param', v.object({ meetingId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            custom_questions: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    answers: v.pipe(
                      v.array(v.string()),
                      v.description(
                        'Answer choices for the question. Can not be used with Short answer type.',
                      ),
                    ),
                    required: v.pipe(
                      v.boolean(),
                      v.description(
                        'State whether registrants are required to answer custom questions or not.',
                      ),
                    ),
                    title: v.pipe(v.string(), v.description('Title of the question.')),
                    type: v.pipe(
                      v.picklist(['short', 'single', 'multiple']),
                      v.description('The type of registration question and answers.'),
                    ),
                  }),
                ),
              ),
              v.description('Array of Registrant Custom Questions'),
            ),
            questions: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    field_name: v.pipe(
                      v.picklist([
                        'last_name',
                        'address',
                        'city',
                        'country',
                        'zip',
                        'state',
                        'phone',
                        'industry',
                        'org',
                        'job_title',
                        'purchasing_time_frame',
                        'role_in_purchase_process',
                        'no_of_employees',
                        'comments',
                      ]),
                      v.description('Field name.'),
                    ),
                    required: v.pipe(
                      v.boolean(),
                      v.description(
                        'State whether the field is required to be answered by the registrant or not.',
                      ),
                    ),
                  }),
                ),
              ),
              v.description('Array of Registrant Questions'),
            ),
          }),
        ),
        v.description('Recording Registrant Questions'),
      ),
    ),
    sValidator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            custom_questions: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.partial(
                    v.object({
                      answers: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.string()),
                        ),
                        v.description(
                          'Answer choices for the question. Can not be used with Short answer type.',
                        ),
                      ),
                      required: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description(
                          'State whether registrants are required to answer custom questions or not.',
                        ),
                      ),
                      title: v.pipe(v.string(), v.description('Title of the question.')),
                      type: v.pipe(
                        v.picklist(['short', 'single', 'multiple']),
                        v.description('The type of registration question and answers.'),
                      ),
                    }),
                  ),
                ),
              ),
              v.description('Array of Registrant Custom Questions'),
            ),
            questions: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.partial(
                    v.object({
                      field_name: v.pipe(
                        v.picklist([
                          'last_name',
                          'address',
                          'city',
                          'country',
                          'zip',
                          'state',
                          'phone',
                          'industry',
                          'org',
                          'job_title',
                          'purchasing_time_frame',
                          'role_in_purchase_process',
                          'no_of_employees',
                          'comments',
                        ]),
                        v.description('Field name.'),
                      ),
                      required: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description(
                          'State whether the field is required to be answered by the registrant or not.',
                        ),
                      ),
                    }),
                  ),
                ),
              ),
              v.description('Array of Registrant Questions'),
            ),
          }),
        ),
        v.description('Recording Registrant Questions'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/meetings/:meetingId/recordings/registrants/status',
    sValidator(
      'param',
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          action: v.picklist(['approve', 'deny']),
          registrants: v.optional(
            v.pipe(
              v.array(v.partial(v.object({ id: v.string() }))),
              v.description('List of registrants'),
            ),
          ),
        }),
        v.description('Registrant Status'),
      ),
    ),
    sValidator(
      'form',
      v.pipe(
        v.object({
          action: v.picklist(['approve', 'deny']),
          registrants: v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.partial(v.object({ id: v.string() }))),
              ),
              v.description('List of registrants'),
            ),
          ),
        }),
        v.description('Registrant Status'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/recordings/settings',
    sValidator('param', v.object({ meetingId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/meetings/:meetingId/recordings/settings',
    sValidator('param', v.object({ meetingId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          approval_type: v.pipe(
            v.union([v.literal(0), v.literal(1), v.literal(2)]),
            v.description(
              'Approval type for the registration.<br>\n`0`- Automatically approve the registration when a user registers.<br>\n`1` - Manually approve or deny the registration of a user.<br>\n`2` - No registration required to view the recording.',
            ),
          ),
          authentication_domains: v.pipe(v.string(), v.description('Authentication domains.')),
          authentication_option: v.pipe(v.string(), v.description('Authentication Options.')),
          on_demand: v.pipe(
            v.boolean(),
            v.description('Determine whether registration  isrequired to view the recording.'),
          ),
          password: v.pipe(
            v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(10)),
            v.description(
              'Enable password protection for the recording by setting a password. The password must have a minimum of **eight** characters with a mix of numbers, letters and special characters.<br><br>\n**Note:** If the account owner or the admin has set minimum password strength requirements for recordings via Account Settings, the password value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
            ),
          ),
          recording_authentication: v.pipe(
            v.boolean(),
            v.description('Only authenticated users can view.'),
          ),
          send_email_to_host: v.pipe(
            v.boolean(),
            v.description(
              'Send an email to host when someone registers to view the recording. This applies for On-demand recordings only.',
            ),
          ),
          share_recording: v.pipe(
            v.picklist(['publicly', 'internally', 'none']),
            v.description('Determine how the meeting recording is shared.'),
          ),
          show_social_share_buttons: v.pipe(
            v.boolean(),
            v.description(
              'Show social share buttons on registration page. This applies for On-demand recordings only.',
            ),
          ),
          topic: v.pipe(v.string(), v.description('Name of the recording.')),
          viewer_download: v.pipe(
            v.boolean(),
            v.description('Determine whether a viewer can download the recording file or not.'),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          approval_type: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [0, 1, 2] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(0), v.literal(1), v.literal(2)]),
            ),
            v.description(
              'Approval type for the registration.<br>\n`0`- Automatically approve the registration when a user registers.<br>\n`1` - Manually approve or deny the registration of a user.<br>\n`2` - No registration required to view the recording.',
            ),
          ),
          authentication_domains: v.pipe(v.string(), v.description('Authentication domains.')),
          authentication_option: v.pipe(v.string(), v.description('Authentication Options.')),
          on_demand: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Determine whether registration  isrequired to view the recording.'),
          ),
          password: v.pipe(
            v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(10)),
            v.description(
              'Enable password protection for the recording by setting a password. The password must have a minimum of **eight** characters with a mix of numbers, letters and special characters.<br><br>\n**Note:** If the account owner or the admin has set minimum password strength requirements for recordings via Account Settings, the password value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
            ),
          ),
          recording_authentication: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Only authenticated users can view.'),
          ),
          send_email_to_host: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Send an email to host when someone registers to view the recording. This applies for On-demand recordings only.',
            ),
          ),
          share_recording: v.pipe(
            v.picklist(['publicly', 'internally', 'none']),
            v.description('Determine how the meeting recording is shared.'),
          ),
          show_social_share_buttons: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Show social share buttons on registration page. This applies for On-demand recordings only.',
            ),
          ),
          topic: v.pipe(v.string(), v.description('Name of the recording.')),
          viewer_download: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Determine whether a viewer can download the recording file or not.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/meetings/:meetingId/recordings/status',
    sValidator('param', v.object({ meetingId: v.string() })),
    sValidator('json', v.partial(v.object({ action: v.literal('recover') }))),
    sValidator('form', v.partial(v.object({ action: v.literal('recover') }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/meetings/:meetingId/recordings/:recordingId',
    sValidator('param', v.object({ meetingId: v.string(), recordingId: v.string() })),
    sValidator('query', v.object({ action: v.optional(v.picklist(['trash', 'delete']), 'trash') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/meetings/:meetingId/recordings/:recordingId/status',
    sValidator('param', v.object({ meetingId: v.string(), recordingId: v.string() })),
    sValidator('json', v.partial(v.object({ action: v.literal('recover') }))),
    sValidator('form', v.partial(v.object({ action: v.literal('recover') }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/registrants',
    sValidator(
      'param',
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        occurrence_id: v.optional(v.string()),
        status: v.optional(v.picklist(['pending', 'approved', 'denied']), 'approved'),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 300 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(300),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        page_number: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        next_page_token: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/meetings/:meetingId/registrants',
    sValidator(
      'param',
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ occurrence_ids: v.string() }))),
    sValidator(
      'json',
      v.pipe(
        v.intersect([
          v.pipe(
            v.object({
              address: v.optional(v.pipe(v.string(), v.description("Registrant's address."))),
              city: v.optional(v.pipe(v.string(), v.description("Registrant's city."))),
              comments: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'A field that allows registrants to provide any questions or comments that they might have.',
                  ),
                ),
              ),
              country: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                  ),
                ),
              ),
              custom_questions: v.optional(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.partial(v.object({ title: v.string(), value: v.string() })),
                      v.description('Custom Question.'),
                    ),
                  ),
                  v.description('Custom questions.'),
                ),
              ),
              email: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(128)),
                v.description('A valid email address of the registrant.'),
              ),
              first_name: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(64)),
                v.description("Registrant's first name."),
              ),
              industry: v.optional(v.pipe(v.string(), v.description("Registrant's Industry."))),
              job_title: v.optional(v.pipe(v.string(), v.description("Registrant's job title."))),
              last_name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(64)),
                  v.description("Registrant's last name."),
                ),
              ),
              no_of_employees: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                  ),
                ),
              ),
              org: v.optional(v.pipe(v.string(), v.description("Registrant's Organization."))),
              phone: v.optional(v.pipe(v.string(), v.description("Registrant's Phone number."))),
              purchasing_time_frame: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                  ),
                ),
              ),
              role_in_purchase_process: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                  ),
                ),
              ),
              state: v.optional(v.pipe(v.string(), v.description("Registrant's State/Province."))),
              zip: v.optional(v.pipe(v.string(), v.description("Registrant's Zip/Postal Code."))),
            }),
            v.description('Registrant base object.'),
          ),
          v.partial(
            v.object({
              language: v.pipe(
                v.string(),
                v.description(
                  "Registrant's language preference for confirmation  emails. The value can be one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.",
                ),
              ),
            }),
          ),
          v.partial(v.object({ auto_approve: v.boolean() })),
        ]),
        v.description(' Registrant.'),
      ),
    ),
    sValidator(
      'form',
      v.pipe(
        v.intersect([
          v.pipe(
            v.object({
              address: v.optional(v.pipe(v.string(), v.description("Registrant's address."))),
              city: v.optional(v.pipe(v.string(), v.description("Registrant's city."))),
              comments: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'A field that allows registrants to provide any questions or comments that they might have.',
                  ),
                ),
              ),
              country: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                  ),
                ),
              ),
              custom_questions: v.optional(
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.partial(v.object({ title: v.string(), value: v.string() })),
                        v.description('Custom Question.'),
                      ),
                    ),
                  ),
                  v.description('Custom questions.'),
                ),
              ),
              email: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(128)),
                v.description('A valid email address of the registrant.'),
              ),
              first_name: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(64)),
                v.description("Registrant's first name."),
              ),
              industry: v.optional(v.pipe(v.string(), v.description("Registrant's Industry."))),
              job_title: v.optional(v.pipe(v.string(), v.description("Registrant's job title."))),
              last_name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(64)),
                  v.description("Registrant's last name."),
                ),
              ),
              no_of_employees: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                  ),
                ),
              ),
              org: v.optional(v.pipe(v.string(), v.description("Registrant's Organization."))),
              phone: v.optional(v.pipe(v.string(), v.description("Registrant's Phone number."))),
              purchasing_time_frame: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                  ),
                ),
              ),
              role_in_purchase_process: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                  ),
                ),
              ),
              state: v.optional(v.pipe(v.string(), v.description("Registrant's State/Province."))),
              zip: v.optional(v.pipe(v.string(), v.description("Registrant's Zip/Postal Code."))),
            }),
            v.description('Registrant base object.'),
          ),
          v.partial(
            v.object({
              language: v.pipe(
                v.string(),
                v.description(
                  "Registrant's language preference for confirmation  emails. The value can be one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.",
                ),
              ),
            }),
          ),
          v.partial(
            v.object({
              auto_approve: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            }),
          ),
        ]),
        v.description(' Registrant.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/registrants/questions',
    sValidator(
      'param',
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/meetings/:meetingId/registrants/questions',
    sValidator(
      'param',
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            custom_questions: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    answers: v.pipe(
                      v.array(v.string()),
                      v.description(
                        'Answer choices for the question. Can not be used for `short` question type as this type of question requires registrants to type out the answer.',
                      ),
                    ),
                    required: v.pipe(
                      v.boolean(),
                      v.description(
                        'Indicates whether or not the custom question is required to be answered by participants or not.',
                      ),
                    ),
                    title: v.pipe(v.string(), v.description('Title of the custom question.')),
                    type: v.pipe(
                      v.picklist(['short', 'single']),
                      v.description('Type of the question being asked.'),
                    ),
                  }),
                ),
              ),
              v.description('Array of Registrant Custom Questions'),
            ),
            questions: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    field_name: v.pipe(
                      v.picklist([
                        'address',
                        'city',
                        'country',
                        'zip',
                        'state',
                        'phone',
                        'industry',
                        'org',
                        'job_title',
                        'purchasing_time_frame',
                        'role_in_purchase_process',
                        'no_of_employees',
                        'comments',
                      ]),
                      v.description('Field name of the question.'),
                    ),
                    required: v.pipe(
                      v.boolean(),
                      v.description(
                        'Indicates whether or not the displayed fields are required to be filled out by registrants.',
                      ),
                    ),
                  }),
                ),
              ),
              v.description('Array of Registrant Questions'),
            ),
          }),
        ),
        v.description('Meeting Registrant Questions'),
      ),
    ),
    sValidator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            custom_questions: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.partial(
                    v.object({
                      answers: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.string()),
                        ),
                        v.description(
                          'Answer choices for the question. Can not be used for `short` question type as this type of question requires registrants to type out the answer.',
                        ),
                      ),
                      required: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description(
                          'Indicates whether or not the custom question is required to be answered by participants or not.',
                        ),
                      ),
                      title: v.pipe(v.string(), v.description('Title of the custom question.')),
                      type: v.pipe(
                        v.picklist(['short', 'single']),
                        v.description('Type of the question being asked.'),
                      ),
                    }),
                  ),
                ),
              ),
              v.description('Array of Registrant Custom Questions'),
            ),
            questions: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.partial(
                    v.object({
                      field_name: v.pipe(
                        v.picklist([
                          'address',
                          'city',
                          'country',
                          'zip',
                          'state',
                          'phone',
                          'industry',
                          'org',
                          'job_title',
                          'purchasing_time_frame',
                          'role_in_purchase_process',
                          'no_of_employees',
                          'comments',
                        ]),
                        v.description('Field name of the question.'),
                      ),
                      required: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description(
                          'Indicates whether or not the displayed fields are required to be filled out by registrants.',
                        ),
                      ),
                    }),
                  ),
                ),
              ),
              v.description('Array of Registrant Questions'),
            ),
          }),
        ),
        v.description('Meeting Registrant Questions'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/meetings/:meetingId/registrants/status',
    sValidator(
      'param',
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ occurrence_id: v.string() }))),
    sValidator(
      'json',
      v.object({
        action: v.pipe(
          v.picklist(['approve', 'cancel', 'deny']),
          v.description(
            "Registrant Status:<br>`approve` - Approve registrant.<br>`cancel` - Cancel previously approved registrant's registration.<br>`deny` - Deny registrant.",
          ),
        ),
        registrants: v.optional(
          v.pipe(
            v.array(v.partial(v.object({ email: v.string(), id: v.string() }))),
            v.description('List of registrants.'),
          ),
        ),
      }),
    ),
    sValidator(
      'form',
      v.object({
        action: v.pipe(
          v.picklist(['approve', 'cancel', 'deny']),
          v.description(
            "Registrant Status:<br>`approve` - Approve registrant.<br>`cancel` - Cancel previously approved registrant's registration.<br>`deny` - Deny registrant.",
          ),
        ),
        registrants: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.partial(v.object({ email: v.string(), id: v.string() }))),
            ),
            v.description('List of registrants.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/meetings/:meetingId/registrants/:registrantId',
    sValidator(
      'param',
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        registrantId: v.string(),
      }),
    ),
    sValidator('query', v.partial(v.object({ occurrence_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/meetings/:meetingId/status',
    sValidator(
      'param',
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          action: v.pipe(
            v.picklist(['end', 'recover']),
            v.description(
              '`end` - End a meeting.<br>\n`recover` - [Recover](https://support.zoom.us/hc/en-us/articles/360038297111-Recover-a-deleted-meeting) a deleted meeting.\n',
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          action: v.pipe(
            v.picklist(['end', 'recover']),
            v.description(
              '`end` - End a meeting.<br>\n`recover` - [Recover](https://support.zoom.us/hc/en-us/articles/360038297111-Recover-a-deleted-meeting) a deleted meeting.\n',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
