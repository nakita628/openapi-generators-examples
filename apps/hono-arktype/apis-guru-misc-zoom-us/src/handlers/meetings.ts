import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const meetingsHandler = new Hono()
  .get(
    '/meetings/:meetingId',
    sValidator(
      'param',
      type({
        meetingId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'occurrence_id?': 'string',
        'show_previous_occurrences?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/meetings/:meetingId',
    sValidator(
      'param',
      type({
        meetingId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'occurrence_id?': 'string',
        'schedule_for_reminder?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'cancel_meeting_reminder?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/meetings/:meetingId',
    sValidator(
      'param',
      type({
        meetingId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('query', type({ 'occurrence_id?': 'string' })),
    sValidator(
      'json',
      type(
        type({
          'schedule_for?': type('string').describe(
            'Email or userId if you want to schedule meeting for another user.',
          ),
        }),
      ).and(
        type({
          'agenda?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
            )
            .describe('Meeting description.'),
          'duration?': type('number.integer').describe(
            'Meeting duration (minutes). Used for scheduled meetings only.',
          ),
          'password?': type('string')
            .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
            .describe(
              'Meeting passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
            ),
          'recurrence?': type({
            'end_date_time?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
            ),
            'end_times?': type('number.integer <= 365').describe(
              'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
            ),
            'monthly_day?': type('number.integer').describe(
              "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
            ),
            'monthly_week?': type('-1 | 1 | 2 | 3 | 4').describe(
              "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
            ),
            'monthly_week_day?': type('1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
              "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
            ),
            'repeat_interval?': type('number.integer').describe(
              'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
            ),
            type: type('1 | 2 | 3').describe(
              'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
            ),
            'weekly_days?': type("'1' | '2' | '3' | '4' | '5' | '6' | '7'").describe(
              'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
            ),
          }).describe(
            'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
          ),
          'settings?': type(
            type({
              'allow_multiple_devices?': type('boolean').describe(
                'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
              ),
              'alternative_hosts?': type('string').describe(
                "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
              ),
              'alternative_hosts_email_notification?': type('boolean').describe(
                'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
              ),
              'approval_type?': type('0 | 1 | 2').describe(
                'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
              ),
              'approved_or_denied_countries_or_regions?': type({
                'approved_list?': type('string[]').describe(
                  'List of countries/regions from where participants can join this meeting. ',
                ),
                'denied_list?': type('string[]').describe(
                  'List of countries/regions from where participants can not join this meeting. ',
                ),
                'enable?': type('boolean').describe(
                  '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                ),
                'method?': type("'approve' | 'deny'").describe(
                  'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                ),
              }).describe(
                'Approve or block users from specific regions/countries from joining this meeting. \n',
              ),
              'audio?': type("'both' | 'telephony' | 'voip'").describe(
                'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
              ),
              'authentication_domains?': type('string').describe(
                'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
              ),
              'authentication_exception?': type(
                type({
                  'email?': type('string.email').describe('Email address of the participant.'),
                  'name?': type('string').describe('Name of the participant.'),
                }),
              )
                .array()
                .describe(
                  'The participants added here will receive unique meeting invite links and bypass authentication.',
                ),
              'authentication_name?': type('string').describe(
                'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
              ),
              'authentication_option?': type('string').describe(
                'Meeting authentication option id.',
              ),
              'auto_recording?': type("'local' | 'cloud' | 'none'").describe(
                'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
              ),
              'breakout_room?': type({
                'enable?': type('boolean').describe(
                  'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                ),
                'rooms?': type(
                  type({
                    'name?': type('string').describe('Name of the breakout room.'),
                    'participants?': type('string[]').describe(
                      'Email addresses of the participants who are to be assigned to the breakout room.',
                    ),
                  }),
                )
                  .array()
                  .describe('Create room(s).'),
              }).describe(
                'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
              ),
              'close_registration?': type('boolean').describe(
                'Close registration after event date',
              ),
              'cn_meeting?': type('boolean').describe('Host meeting in China.'),
              'contact_email?': type('string').describe('Contact email for registration'),
              'contact_name?': type('string').describe('Contact name for registration'),
              'custom_keys?': type(
                type(
                  type({
                    'key?': type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                      )
                      .describe('Custom key associated with the user.'),
                    'value?': type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                      )
                      .describe('Value of the custom key associated with the user.'),
                  }),
                ).array(),
              )
                .and(type('unknown[] <= 10'))
                .describe('Custom keys and values assigned to the meeting.'),
              'encryption_type?': type("'enhanced_encryption' | 'e2ee'").describe(
                'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
              ),
              'enforce_login?': type('boolean').describe(
                'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
              ),
              'enforce_login_domains?': type('string').describe(
                'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
              ),
              'global_dial_in_countries?': type('string[]').describe(
                'List of global dial-in countries',
              ),
              'global_dial_in_numbers?': type(
                type({
                  'city?': type('string').describe(
                    'City of the number, if any. For example, Chicago.',
                  ),
                  'country?': type('string').describe('Country code. For example, BR.'),
                  'country_name?': type('string').describe(
                    'Full name of country. For example, Brazil.',
                  ),
                  'number?': type('string').describe('Phone number. For example, +1 2332357613.'),
                  'type?': type("'toll' | 'tollfree'").describe('Type of number. '),
                }),
              )
                .array()
                .describe('Global Dial-in Countries/Regions'),
              'host_video?': type('boolean').describe(
                'Start video when the host joins the meeting.',
              ),
              'in_meeting?': type('boolean').describe('Host meeting in India.'),
              'jbh_time?': type('0 | 5 | 10').describe(
                'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
              ),
              'join_before_host?': type('boolean').describe(
                'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
              ),
              'language_interpretation?': type({
                'enable?': 'boolean',
                'interpreters?': type(
                  type({
                    'email?': type('string.email').describe('Email address of the interpreter.'),
                    'languages?': type('string').describe(
                      'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                    ),
                  }),
                )
                  .array()
                  .describe('Information associated with the interpreter.'),
              }),
              'meeting_authentication?': type('boolean').describe(
                '`true`- Only authenticated users can join meetings.',
              ),
              'mute_upon_entry?': type('boolean').describe('Mute participants upon entry.'),
              'participant_video?': type('boolean').describe(
                'Start video when participants join the meeting.',
              ),
              'registrants_confirmation_email?': type('boolean').describe(
                'Send confirmation email to registrants upon successful registration.',
              ),
              'registrants_email_notification?': type('boolean').describe(
                'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
              ),
              'registration_type?': type('1 | 2 | 3').describe(
                'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
              ),
              'show_share_button?': type('boolean').describe(
                'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
              ),
              'use_pmi?': type('boolean').describe(
                'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
              ),
              'waiting_room?': type('boolean').describe('Enable waiting room'),
              'watermark?': type('boolean').describe('Add watermark when viewing a shared screen.'),
            }).describe('Meeting settings.'),
          ).and(
            type({
              'registrants_confirmation_email?': type('boolean').describe(
                'Send confirmation Email to Registrants',
              ),
            }),
          ),
          'start_time?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            "Meeting start time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss'Z'\", always use GMT time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss\", you should use local time and  specify the time zone. Only used for scheduled meetings and recurring meetings with a fixed time.",
          ),
          'template_id?': type('string').describe(
            'Unique identifier of the meeting template. \n\nUse this field if you would like to [schedule the meeting from a meeting template](https://support.zoom.us/hc/en-us/articles/360036559151-Meeting-templates#h_86f06cff-0852-4998-81c5-c83663c176fb). You can retrieve the value of this field by calling the [List meeting templates]() API.',
          ),
          'timezone?': type('string').describe(
            'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
          ),
          'topic?': type('string').describe('Meeting topic.'),
          'tracking_fields?': type(
            type({
              'field?': type('string').describe('Tracking fields type'),
              'value?': type('string').describe('Tracking fields value'),
            }),
          )
            .array()
            .describe('Tracking fields'),
          'type?': type('1 | 2 | 3 | 8').describe(
            'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with a fixed time.',
          ),
        })
          .describe('Base object for sessions.')
          .describe('Meeting object'),
      ),
    ),
    sValidator(
      'form',
      type(
        type({
          'schedule_for?': type('string').describe(
            'Email or userId if you want to schedule meeting for another user.',
          ),
        }),
      ).and(
        type({
          'agenda?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
            )
            .describe('Meeting description.'),
          'duration?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe('Meeting duration (minutes). Used for scheduled meetings only.'),
          'password?': type('string')
            .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
            .describe(
              'Meeting passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
            ),
          'recurrence?': type({
            'end_date_time?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
            ),
            'end_times?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer <= 365')
              .describe(
                'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
              ),
            'monthly_day?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe(
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
              ),
            'monthly_week?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('-1 | 1 | 2 | 3 | 4')
              .describe(
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
              ),
            'monthly_week_day?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('1 | 2 | 3 | 4 | 5 | 6 | 7')
              .describe(
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
              ),
            'repeat_interval?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe(
                'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
              ),
            type: type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('1 | 2 | 3')
              .describe(
                'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
              ),
            'weekly_days?': type("'1' | '2' | '3' | '4' | '5' | '6' | '7'").describe(
              'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
            ),
          }).describe(
            'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
          ),
          'settings?': type(
            type({
              'allow_multiple_devices?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                ),
              'alternative_hosts?': type('string').describe(
                "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
              ),
              'alternative_hosts_email_notification?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
                ),
              'approval_type?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('0 | 1 | 2')
                .describe(
                  'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                ),
              'approved_or_denied_countries_or_regions?': type({
                'approved_list?': type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]')
                  .describe(
                    'List of countries/regions from where participants can join this meeting. ',
                  ),
                'denied_list?': type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]')
                  .describe(
                    'List of countries/regions from where participants can not join this meeting. ',
                  ),
                'enable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                  ),
                'method?': type("'approve' | 'deny'").describe(
                  'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                ),
              }).describe(
                'Approve or block users from specific regions/countries from joining this meeting. \n',
              ),
              'audio?': type("'both' | 'telephony' | 'voip'").describe(
                'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
              ),
              'authentication_domains?': type('string').describe(
                'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
              ),
              'authentication_exception?': type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type({
                      'email?': type('string.email').describe('Email address of the participant.'),
                      'name?': type('string').describe('Name of the participant.'),
                    }),
                  ).array(),
                )
                .describe(
                  'The participants added here will receive unique meeting invite links and bypass authentication.',
                ),
              'authentication_name?': type('string').describe(
                'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
              ),
              'authentication_option?': type('string').describe(
                'Meeting authentication option id.',
              ),
              'auto_recording?': type("'local' | 'cloud' | 'none'").describe(
                'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
              ),
              'breakout_room?': type({
                'enable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                  ),
                'rooms?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        'name?': type('string').describe('Name of the breakout room.'),
                        'participants?': type('unknown')
                          .pipe((data) =>
                            data === undefined || Array.isArray(data) ? data : [data],
                          )
                          .to('string[]')
                          .describe(
                            'Email addresses of the participants who are to be assigned to the breakout room.',
                          ),
                      }),
                    ).array(),
                  )
                  .describe('Create room(s).'),
              }).describe(
                'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
              ),
              'close_registration?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Close registration after event date'),
              'cn_meeting?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Host meeting in China.'),
              'contact_email?': type('string').describe('Contact email for registration'),
              'contact_name?': type('string').describe('Contact name for registration'),
              'custom_keys?': type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type(
                      type({
                        'key?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                          )
                          .describe('Custom key associated with the user.'),
                        'value?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                          )
                          .describe('Value of the custom key associated with the user.'),
                      }),
                    ).array(),
                  ).and(type('unknown[] <= 10')),
                )
                .describe('Custom keys and values assigned to the meeting.'),
              'encryption_type?': type("'enhanced_encryption' | 'e2ee'").describe(
                'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
              ),
              'enforce_login?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                ),
              'enforce_login_domains?': type('string').describe(
                'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
              ),
              'global_dial_in_countries?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('List of global dial-in countries'),
              'global_dial_in_numbers?': type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type({
                      'city?': type('string').describe(
                        'City of the number, if any. For example, Chicago.',
                      ),
                      'country?': type('string').describe('Country code. For example, BR.'),
                      'country_name?': type('string').describe(
                        'Full name of country. For example, Brazil.',
                      ),
                      'number?': type('string').describe(
                        'Phone number. For example, +1 2332357613.',
                      ),
                      'type?': type("'toll' | 'tollfree'").describe('Type of number. '),
                    }),
                  ).array(),
                )
                .describe('Global Dial-in Countries/Regions'),
              'host_video?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Start video when the host joins the meeting.'),
              'in_meeting?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Host meeting in India.'),
              'jbh_time?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('0 | 5 | 10')
                .describe(
                  'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
                ),
              'join_before_host?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
                ),
              'language_interpretation?': type({
                'enable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                'interpreters?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        'email?': type('string.email').describe(
                          'Email address of the interpreter.',
                        ),
                        'languages?': type('string').describe(
                          'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                        ),
                      }),
                    ).array(),
                  )
                  .describe('Information associated with the interpreter.'),
              }),
              'meeting_authentication?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('`true`- Only authenticated users can join meetings.'),
              'mute_upon_entry?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Mute participants upon entry.'),
              'participant_video?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Start video when participants join the meeting.'),
              'registrants_confirmation_email?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Send confirmation email to registrants upon successful registration.'),
              'registrants_email_notification?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                ),
              'registration_type?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('1 | 2 | 3')
                .describe(
                  'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
                ),
              'show_share_button?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                ),
              'use_pmi?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
                ),
              'waiting_room?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Enable waiting room'),
              'watermark?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Add watermark when viewing a shared screen.'),
            }).describe('Meeting settings.'),
          ).and(
            type({
              'registrants_confirmation_email?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Send confirmation Email to Registrants'),
            }),
          ),
          'start_time?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            "Meeting start time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss'Z'\", always use GMT time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss\", you should use local time and  specify the time zone. Only used for scheduled meetings and recurring meetings with a fixed time.",
          ),
          'template_id?': type('string').describe(
            'Unique identifier of the meeting template. \n\nUse this field if you would like to [schedule the meeting from a meeting template](https://support.zoom.us/hc/en-us/articles/360036559151-Meeting-templates#h_86f06cff-0852-4998-81c5-c83663c176fb). You can retrieve the value of this field by calling the [List meeting templates]() API.',
          ),
          'timezone?': type('string').describe(
            'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
          ),
          'topic?': type('string').describe('Meeting topic.'),
          'tracking_fields?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  'field?': type('string').describe('Tracking fields type'),
                  'value?': type('string').describe('Tracking fields value'),
                }),
              ).array(),
            )
            .describe('Tracking fields'),
          'type?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('1 | 2 | 3 | 8')
            .describe(
              'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with a fixed time.',
            ),
        })
          .describe('Base object for sessions.')
          .describe('Meeting object'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/meetings/:meetingId/batch_polls',
    sValidator('param', type({ meetingId: 'string' })),
    sValidator(
      'json',
      type({
        'questions?': type(
          type({
            'answers?': type('string[]').describe('Possible answers for the question.'),
            'name?': type('string').describe('Name of the question.'),
            'type?': type("'single' | 'multiple'").describe(
              'Question type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
            ),
          }),
        ).array(),
        'title?': type('string').describe('Meeting Poll Title.'),
      }),
    ),
    sValidator(
      'form',
      type({
        'questions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'answers?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('Possible answers for the question.'),
              'name?': type('string').describe('Name of the question.'),
              'type?': type("'single' | 'multiple'").describe(
                'Question type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
              ),
            }),
          ).array(),
        ),
        'title?': type('string').describe('Meeting Poll Title.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/invitation',
    sValidator(
      'param',
      type({
        meetingId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/livestream',
    sValidator('param', type({ meetingId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/meetings/:meetingId/livestream',
    sValidator(
      'param',
      type({
        meetingId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'json',
      type({
        'page_url?': type('string.url')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('The livestream page URL.'),
        stream_key: type('string')
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
          .describe('Stream name and key.'),
        stream_url: type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('Streaming URL.'),
      }).describe('Meeting live stream.'),
    ),
    sValidator(
      'form',
      type({
        'page_url?': type('string.url')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('The livestream page URL.'),
        stream_key: type('string')
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
          .describe('Stream name and key.'),
        stream_url: type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('Streaming URL.'),
      }).describe('Meeting live stream.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/meetings/:meetingId/livestream/status',
    sValidator(
      'param',
      type({
        meetingId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'json',
      type({
        'action?': type("'start' | 'stop'").describe(
          'Update the status of a livestream.\n\nThe value can be one of the following:<br>\n`start`: Start a live stream. <br>\n`stop`: Stop an ongoing live stream.',
        ),
        'settings?': type({
          'active_speaker_name?': type('boolean').describe(
            'Display the name of the active speaker during a live stream.',
          ),
          'display_name?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('Display name of the live stream.'),
        }).describe(
          'Update the settings of a live streaming session. The settings can only be updated for a live stream that has been stopped. You can not update the settings of an ongoing live stream.',
        ),
      }).describe('Meeting live stream status.'),
    ),
    sValidator(
      'form',
      type({
        'action?': type("'start' | 'stop'").describe(
          'Update the status of a livestream.\n\nThe value can be one of the following:<br>\n`start`: Start a live stream. <br>\n`stop`: Stop an ongoing live stream.',
        ),
        'settings?': type({
          'active_speaker_name?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Display the name of the active speaker during a live stream.'),
          'display_name?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('Display name of the live stream.'),
        }).describe(
          'Update the settings of a live streaming session. The settings can only be updated for a live stream that has been stopped. You can not update the settings of an ongoing live stream.',
        ),
      }).describe('Meeting live stream status.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/polls',
    sValidator(
      'param',
      type({
        meetingId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/meetings/:meetingId/polls',
    sValidator(
      'param',
      type({
        meetingId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'json',
      type({
        'questions?': type(
          type({
            'answers?': type('string[]').describe('Answers to the questions'),
            'name?': type('string').describe('Question to be asked to the attendees.'),
            'type?': type("'single' | 'multiple'").describe(
              'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
            ),
          }),
        )
          .array()
          .describe('Array of Polls'),
        'title?': type('string').describe('Title for the poll.'),
      }).describe('Poll'),
    ),
    sValidator(
      'form',
      type({
        'questions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'answers?': type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]')
                  .describe('Answers to the questions'),
                'name?': type('string').describe('Question to be asked to the attendees.'),
                'type?': type("'single' | 'multiple'").describe(
                  'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                ),
              }),
            ).array(),
          )
          .describe('Array of Polls'),
        'title?': type('string').describe('Title for the poll.'),
      }).describe('Poll'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/polls/:pollId',
    sValidator(
      'param',
      type({
        meetingId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        pollId: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/meetings/:meetingId/polls/:pollId',
    sValidator(
      'param',
      type({
        meetingId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        pollId: 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'questions?': type(
          type({
            'answers?': type('string[]').describe('Answers to the questions'),
            'name?': type('string').describe('Question to be asked to the attendees.'),
            'type?': type("'single' | 'multiple'").describe(
              'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
            ),
          }),
        )
          .array()
          .describe('Array of Polls'),
        'title?': type('string').describe('Title for the poll.'),
      }).describe('Poll'),
    ),
    sValidator(
      'form',
      type({
        'questions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'answers?': type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]')
                  .describe('Answers to the questions'),
                'name?': type('string').describe('Question to be asked to the attendees.'),
                'type?': type("'single' | 'multiple'").describe(
                  'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                ),
              }),
            ).array(),
          )
          .describe('Array of Polls'),
        'title?': type('string').describe('Title for the poll.'),
      }).describe('Poll'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/meetings/:meetingId/polls/:pollId',
    sValidator(
      'param',
      type({
        meetingId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        pollId: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/recordings',
    sValidator('param', type({ meetingId: 'string' })),
    sValidator(
      'query',
      type({
        'include_fields?': 'string',
        'ttl?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 604800'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/meetings/:meetingId/recordings',
    sValidator('param', type({ meetingId: 'string' })),
    sValidator('query', type({ 'action?': "'trash' | 'delete'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/recordings/registrants',
    sValidator(
      'param',
      type({
        meetingId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'status?': "'pending' | 'approved' | 'denied'",
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 300'),
        'page_number?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_page_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/meetings/:meetingId/recordings/registrants',
    sValidator(
      'param',
      type({
        meetingId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'json',
      type({
        'address?': type('string').describe("Registrant's address."),
        'city?': type('string').describe("Registrant's city."),
        'comments?': type('string').describe(
          'A field that allows registrants to provide any questions or comments that they might have.',
        ),
        'country?': type('string').describe(
          "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
        ),
        'custom_questions?': type(
          type({ 'title?': 'string', 'value?': 'string' }).describe('Custom Question.'),
        )
          .array()
          .describe('Custom questions.'),
        email: type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('A valid email address of the registrant.'),
        first_name: type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe("Registrant's first name."),
        'industry?': type('string').describe("Registrant's Industry."),
        'job_title?': type('string').describe("Registrant's job title."),
        'last_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe("Registrant's last name."),
        'no_of_employees?': type('string').describe(
          'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
        ),
        'org?': type('string').describe("Registrant's Organization."),
        'phone?': type('string').describe("Registrant's Phone number."),
        'purchasing_time_frame?': type('string').describe(
          'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
        ),
        'role_in_purchase_process?': type('string').describe(
          'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
        ),
        'state?': type('string').describe("Registrant's State/Province."),
        'zip?': type('string').describe("Registrant's Zip/Postal Code."),
      })
        .describe('Registrant base object.')
        .describe(' Registrant.'),
    ),
    sValidator(
      'form',
      type({
        'address?': type('string').describe("Registrant's address."),
        'city?': type('string').describe("Registrant's city."),
        'comments?': type('string').describe(
          'A field that allows registrants to provide any questions or comments that they might have.',
        ),
        'country?': type('string').describe(
          "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
        ),
        'custom_questions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({ 'title?': 'string', 'value?': 'string' }).describe('Custom Question.'),
            ).array(),
          )
          .describe('Custom questions.'),
        email: type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('A valid email address of the registrant.'),
        first_name: type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe("Registrant's first name."),
        'industry?': type('string').describe("Registrant's Industry."),
        'job_title?': type('string').describe("Registrant's job title."),
        'last_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe("Registrant's last name."),
        'no_of_employees?': type('string').describe(
          'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
        ),
        'org?': type('string').describe("Registrant's Organization."),
        'phone?': type('string').describe("Registrant's Phone number."),
        'purchasing_time_frame?': type('string').describe(
          'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
        ),
        'role_in_purchase_process?': type('string').describe(
          'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
        ),
        'state?': type('string').describe("Registrant's State/Province."),
        'zip?': type('string').describe("Registrant's Zip/Postal Code."),
      })
        .describe('Registrant base object.')
        .describe(' Registrant.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/recordings/registrants/questions',
    sValidator('param', type({ meetingId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/meetings/:meetingId/recordings/registrants/questions',
    sValidator('param', type({ meetingId: 'string' })),
    sValidator(
      'json',
      type({
        'custom_questions?': type(
          type({
            'answers?': type('string[]').describe(
              'Answer choices for the question. Can not be used with Short answer type.',
            ),
            'required?': type('boolean').describe(
              'State whether registrants are required to answer custom questions or not.',
            ),
            'title?': type('string').describe('Title of the question.'),
            'type?': type("'short' | 'single' | 'multiple'").describe(
              'The type of registration question and answers.',
            ),
          }),
        )
          .array()
          .describe('Array of Registrant Custom Questions'),
        'questions?': type(
          type({
            'field_name?': type(
              "'last_name' | 'address' | 'city' | 'country' | 'zip' | 'state' | 'phone' | 'industry' | 'org' | 'job_title' | 'purchasing_time_frame' | 'role_in_purchase_process' | 'no_of_employees' | 'comments'",
            ).describe('Field name.'),
            'required?': type('boolean').describe(
              'State whether the field is required to be answered by the registrant or not.',
            ),
          }),
        )
          .array()
          .describe('Array of Registrant Questions'),
      }).describe('Recording Registrant Questions'),
    ),
    sValidator(
      'form',
      type({
        'custom_questions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'answers?': type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]')
                  .describe(
                    'Answer choices for the question. Can not be used with Short answer type.',
                  ),
                'required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'State whether registrants are required to answer custom questions or not.',
                  ),
                'title?': type('string').describe('Title of the question.'),
                'type?': type("'short' | 'single' | 'multiple'").describe(
                  'The type of registration question and answers.',
                ),
              }),
            ).array(),
          )
          .describe('Array of Registrant Custom Questions'),
        'questions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'field_name?': type(
                  "'last_name' | 'address' | 'city' | 'country' | 'zip' | 'state' | 'phone' | 'industry' | 'org' | 'job_title' | 'purchasing_time_frame' | 'role_in_purchase_process' | 'no_of_employees' | 'comments'",
                ).describe('Field name.'),
                'required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'State whether the field is required to be answered by the registrant or not.',
                  ),
              }),
            ).array(),
          )
          .describe('Array of Registrant Questions'),
      }).describe('Recording Registrant Questions'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/meetings/:meetingId/recordings/registrants/status',
    sValidator(
      'param',
      type({
        meetingId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'json',
      type({
        action: "'approve' | 'deny'",
        'registrants?': type(type({ 'id?': 'string' }))
          .array()
          .describe('List of registrants'),
      }).describe('Registrant Status'),
    ),
    sValidator(
      'form',
      type({
        action: "'approve' | 'deny'",
        'registrants?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({ 'id?': 'string' })).array(),
          )
          .describe('List of registrants'),
      }).describe('Registrant Status'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/recordings/settings',
    sValidator('param', type({ meetingId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/meetings/:meetingId/recordings/settings',
    sValidator('param', type({ meetingId: 'string' })),
    sValidator(
      'json',
      type({
        'approval_type?': type('0 | 1 | 2').describe(
          'Approval type for the registration.<br>\n`0`- Automatically approve the registration when a user registers.<br>\n`1` - Manually approve or deny the registration of a user.<br>\n`2` - No registration required to view the recording.',
        ),
        'authentication_domains?': type('string').describe('Authentication domains.'),
        'authentication_option?': type('string').describe('Authentication Options.'),
        'on_demand?': type('boolean').describe(
          'Determine whether registration  isrequired to view the recording.',
        ),
        'password?': type('string')
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
          .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
          .describe(
            'Enable password protection for the recording by setting a password. The password must have a minimum of **eight** characters with a mix of numbers, letters and special characters.<br><br>\n**Note:** If the account owner or the admin has set minimum password strength requirements for recordings via Account Settings, the password value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
          ),
        'recording_authentication?': type('boolean').describe('Only authenticated users can view.'),
        'send_email_to_host?': type('boolean').describe(
          'Send an email to host when someone registers to view the recording. This applies for On-demand recordings only.',
        ),
        'share_recording?': type("'publicly' | 'internally' | 'none'").describe(
          'Determine how the meeting recording is shared.',
        ),
        'show_social_share_buttons?': type('boolean').describe(
          'Show social share buttons on registration page. This applies for On-demand recordings only.',
        ),
        'topic?': type('string').describe('Name of the recording.'),
        'viewer_download?': type('boolean').describe(
          'Determine whether a viewer can download the recording file or not.',
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        'approval_type?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1 | 2')
          .describe(
            'Approval type for the registration.<br>\n`0`- Automatically approve the registration when a user registers.<br>\n`1` - Manually approve or deny the registration of a user.<br>\n`2` - No registration required to view the recording.',
          ),
        'authentication_domains?': type('string').describe('Authentication domains.'),
        'authentication_option?': type('string').describe('Authentication Options.'),
        'on_demand?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Determine whether registration  isrequired to view the recording.'),
        'password?': type('string')
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
          .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
          .describe(
            'Enable password protection for the recording by setting a password. The password must have a minimum of **eight** characters with a mix of numbers, letters and special characters.<br><br>\n**Note:** If the account owner or the admin has set minimum password strength requirements for recordings via Account Settings, the password value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
          ),
        'recording_authentication?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Only authenticated users can view.'),
        'send_email_to_host?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Send an email to host when someone registers to view the recording. This applies for On-demand recordings only.',
          ),
        'share_recording?': type("'publicly' | 'internally' | 'none'").describe(
          'Determine how the meeting recording is shared.',
        ),
        'show_social_share_buttons?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Show social share buttons on registration page. This applies for On-demand recordings only.',
          ),
        'topic?': type('string').describe('Name of the recording.'),
        'viewer_download?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Determine whether a viewer can download the recording file or not.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/meetings/:meetingId/recordings/status',
    sValidator('param', type({ meetingId: 'string' })),
    sValidator('json', type({ 'action?': "'recover'" })),
    sValidator('form', type({ 'action?': "'recover'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/meetings/:meetingId/recordings/:recordingId',
    sValidator('param', type({ meetingId: 'string', recordingId: 'string' })),
    sValidator('query', type({ 'action?': "'trash' | 'delete'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/meetings/:meetingId/recordings/:recordingId/status',
    sValidator('param', type({ meetingId: 'string', recordingId: 'string' })),
    sValidator('json', type({ 'action?': "'recover'" })),
    sValidator('form', type({ 'action?': "'recover'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/registrants',
    sValidator(
      'param',
      type({
        meetingId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'occurrence_id?': 'string',
        'status?': "'pending' | 'approved' | 'denied'",
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 300'),
        'page_number?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_page_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/meetings/:meetingId/registrants',
    sValidator(
      'param',
      type({
        meetingId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('query', type({ 'occurrence_ids?': 'string' })),
    sValidator(
      'json',
      type(
        type(
          type({
            'address?': type('string').describe("Registrant's address."),
            'city?': type('string').describe("Registrant's city."),
            'comments?': type('string').describe(
              'A field that allows registrants to provide any questions or comments that they might have.',
            ),
            'country?': type('string').describe(
              "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
            ),
            'custom_questions?': type(
              type({ 'title?': 'string', 'value?': 'string' }).describe('Custom Question.'),
            )
              .array()
              .describe('Custom questions.'),
            email: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
              )
              .describe('A valid email address of the registrant.'),
            first_name: type('string')
              .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
              .describe("Registrant's first name."),
            'industry?': type('string').describe("Registrant's Industry."),
            'job_title?': type('string').describe("Registrant's job title."),
            'last_name?': type('string')
              .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
              .describe("Registrant's last name."),
            'no_of_employees?': type('string').describe(
              'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
            ),
            'org?': type('string').describe("Registrant's Organization."),
            'phone?': type('string').describe("Registrant's Phone number."),
            'purchasing_time_frame?': type('string').describe(
              'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
            ),
            'role_in_purchase_process?': type('string').describe(
              'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
            ),
            'state?': type('string').describe("Registrant's State/Province."),
            'zip?': type('string').describe("Registrant's Zip/Postal Code."),
          }).describe('Registrant base object.'),
        ).and(
          type({
            'language?': type('string').describe(
              "Registrant's language preference for confirmation  emails. The value can be one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.",
            ),
          }),
        ),
      )
        .and(type({ 'auto_approve?': 'boolean' }))
        .describe(' Registrant.'),
    ),
    sValidator(
      'form',
      type(
        type(
          type({
            'address?': type('string').describe("Registrant's address."),
            'city?': type('string').describe("Registrant's city."),
            'comments?': type('string').describe(
              'A field that allows registrants to provide any questions or comments that they might have.',
            ),
            'country?': type('string').describe(
              "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
            ),
            'custom_questions?': type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({ 'title?': 'string', 'value?': 'string' }).describe('Custom Question.'),
                ).array(),
              )
              .describe('Custom questions.'),
            email: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
              )
              .describe('A valid email address of the registrant.'),
            first_name: type('string')
              .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
              .describe("Registrant's first name."),
            'industry?': type('string').describe("Registrant's Industry."),
            'job_title?': type('string').describe("Registrant's job title."),
            'last_name?': type('string')
              .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
              .describe("Registrant's last name."),
            'no_of_employees?': type('string').describe(
              'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
            ),
            'org?': type('string').describe("Registrant's Organization."),
            'phone?': type('string').describe("Registrant's Phone number."),
            'purchasing_time_frame?': type('string').describe(
              'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
            ),
            'role_in_purchase_process?': type('string').describe(
              'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
            ),
            'state?': type('string').describe("Registrant's State/Province."),
            'zip?': type('string').describe("Registrant's Zip/Postal Code."),
          }).describe('Registrant base object.'),
        ).and(
          type({
            'language?': type('string').describe(
              "Registrant's language preference for confirmation  emails. The value can be one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.",
            ),
          }),
        ),
      )
        .and(
          type({
            'auto_approve?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          }),
        )
        .describe(' Registrant.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/registrants/questions',
    sValidator(
      'param',
      type({
        meetingId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/meetings/:meetingId/registrants/questions',
    sValidator(
      'param',
      type({
        meetingId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'json',
      type({
        'custom_questions?': type(
          type({
            'answers?': type('string[]').describe(
              'Answer choices for the question. Can not be used for `short` question type as this type of question requires registrants to type out the answer.',
            ),
            'required?': type('boolean').describe(
              'Indicates whether or not the custom question is required to be answered by participants or not.',
            ),
            'title?': type('string').describe('Title of the custom question.'),
            'type?': type("'short' | 'single'").describe('Type of the question being asked.'),
          }),
        )
          .array()
          .describe('Array of Registrant Custom Questions'),
        'questions?': type(
          type({
            'field_name?': type(
              "'address' | 'city' | 'country' | 'zip' | 'state' | 'phone' | 'industry' | 'org' | 'job_title' | 'purchasing_time_frame' | 'role_in_purchase_process' | 'no_of_employees' | 'comments'",
            ).describe('Field name of the question.'),
            'required?': type('boolean').describe(
              'Indicates whether or not the displayed fields are required to be filled out by registrants.',
            ),
          }),
        )
          .array()
          .describe('Array of Registrant Questions'),
      }).describe('Meeting Registrant Questions'),
    ),
    sValidator(
      'form',
      type({
        'custom_questions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'answers?': type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]')
                  .describe(
                    'Answer choices for the question. Can not be used for `short` question type as this type of question requires registrants to type out the answer.',
                  ),
                'required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'Indicates whether or not the custom question is required to be answered by participants or not.',
                  ),
                'title?': type('string').describe('Title of the custom question.'),
                'type?': type("'short' | 'single'").describe('Type of the question being asked.'),
              }),
            ).array(),
          )
          .describe('Array of Registrant Custom Questions'),
        'questions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'field_name?': type(
                  "'address' | 'city' | 'country' | 'zip' | 'state' | 'phone' | 'industry' | 'org' | 'job_title' | 'purchasing_time_frame' | 'role_in_purchase_process' | 'no_of_employees' | 'comments'",
                ).describe('Field name of the question.'),
                'required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'Indicates whether or not the displayed fields are required to be filled out by registrants.',
                  ),
              }),
            ).array(),
          )
          .describe('Array of Registrant Questions'),
      }).describe('Meeting Registrant Questions'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/meetings/:meetingId/registrants/status',
    sValidator(
      'param',
      type({
        meetingId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('query', type({ 'occurrence_id?': 'string' })),
    sValidator(
      'json',
      type({
        action: type("'approve' | 'cancel' | 'deny'").describe(
          "Registrant Status:<br>`approve` - Approve registrant.<br>`cancel` - Cancel previously approved registrant's registration.<br>`deny` - Deny registrant.",
        ),
        'registrants?': type(type({ 'email?': 'string', 'id?': 'string' }))
          .array()
          .describe('List of registrants.'),
      }),
    ),
    sValidator(
      'form',
      type({
        action: type("'approve' | 'cancel' | 'deny'").describe(
          "Registrant Status:<br>`approve` - Approve registrant.<br>`cancel` - Cancel previously approved registrant's registration.<br>`deny` - Deny registrant.",
        ),
        'registrants?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({ 'email?': 'string', 'id?': 'string' })).array(),
          )
          .describe('List of registrants.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/meetings/:meetingId/registrants/:registrantId',
    sValidator(
      'param',
      type({
        meetingId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        registrantId: 'string',
      }),
    ),
    sValidator('query', type({ 'occurrence_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/meetings/:meetingId/status',
    sValidator(
      'param',
      type({
        meetingId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'json',
      type({
        'action?': type("'end' | 'recover'").describe(
          '`end` - End a meeting.<br>\n`recover` - [Recover](https://support.zoom.us/hc/en-us/articles/360038297111-Recover-a-deleted-meeting) a deleted meeting.\n',
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        'action?': type("'end' | 'recover'").describe(
          '`end` - End a meeting.<br>\n`recover` - [Recover](https://support.zoom.us/hc/en-us/articles/360038297111-Recover-a-deleted-meeting) a deleted meeting.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
