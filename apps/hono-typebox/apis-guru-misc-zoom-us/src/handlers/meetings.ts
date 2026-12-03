import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const meetingsHandler = new Hono()
  .get(
    '/meetings/:meetingId',
    tbValidator(
      'param',
      Type.Object({
        meetingId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        occurrence_id: Type.Optional(Type.String()),
        show_previous_occurrences: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/meetings/:meetingId',
    tbValidator(
      'param',
      Type.Object({
        meetingId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        occurrence_id: Type.Optional(Type.String()),
        schedule_for_reminder: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        cancel_meeting_reminder: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/meetings/:meetingId',
    tbValidator(
      'param',
      Type.Object({
        meetingId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ occurrence_id: Type.Optional(Type.String()) })),
    tbValidator(
      'json',
      Type.Intersect([
        Type.Object({
          schedule_for: Type.Optional(
            Type.String({
              description: 'Email or userId if you want to schedule meeting for another user.',
            }),
          ),
        }),
        Type.Object(
          {
            agenda: Type.Optional(
              Type.String({ maxLength: 2000, description: 'Meeting description.' }),
            ),
            duration: Type.Optional(
              Type.Integer({
                description: 'Meeting duration (minutes). Used for scheduled meetings only.',
              }),
            ),
            password: Type.Optional(
              Type.String({
                maxLength: 10,
                description:
                  'Meeting passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
              }),
            ),
            recurrence: Type.Optional(
              Type.Object(
                {
                  end_date_time: Type.Optional(
                    Type.String({
                      format: 'date-time',
                      description:
                        'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                    }),
                  ),
                  end_times: Type.Optional(
                    Type.Integer({
                      maximum: 365,
                      description:
                        'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
                      default: 1,
                    }),
                  ),
                  monthly_day: Type.Optional(
                    Type.Integer({
                      description:
                        "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                      default: 1,
                    }),
                  ),
                  monthly_week: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal(-1),
                        Type.Literal(1),
                        Type.Literal(2),
                        Type.Literal(3),
                        Type.Literal(4),
                      ],
                      {
                        description:
                          "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                      },
                    ),
                  ),
                  monthly_week_day: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal(1),
                        Type.Literal(2),
                        Type.Literal(3),
                        Type.Literal(4),
                        Type.Literal(5),
                        Type.Literal(6),
                        Type.Literal(7),
                      ],
                      {
                        description:
                          "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                      },
                    ),
                  ),
                  repeat_interval: Type.Optional(
                    Type.Integer({
                      description:
                        'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
                    }),
                  ),
                  type: Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
                    description:
                      'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
                  }),
                  weekly_days: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('1'),
                        Type.Literal('2'),
                        Type.Literal('3'),
                        Type.Literal('4'),
                        Type.Literal('5'),
                        Type.Literal('6'),
                        Type.Literal('7'),
                      ],
                      {
                        description:
                          'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
                        default: '1',
                      },
                    ),
                  ),
                },
                {
                  description:
                    'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
                },
              ),
            ),
            settings: Type.Optional(
              Type.Intersect([
                Type.Object(
                  {
                    allow_multiple_devices: Type.Optional(
                      Type.Boolean({
                        description:
                          'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                      }),
                    ),
                    alternative_hosts: Type.Optional(
                      Type.String({
                        description:
                          "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
                      }),
                    ),
                    alternative_hosts_email_notification: Type.Optional(
                      Type.Boolean({
                        description:
                          'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
                        default: true,
                      }),
                    ),
                    approval_type: Type.Optional(
                      Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
                        description:
                          'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                        default: 2,
                      }),
                    ),
                    approved_or_denied_countries_or_regions: Type.Optional(
                      Type.Object(
                        {
                          approved_list: Type.Optional(
                            Type.Array(Type.String(), {
                              description:
                                'List of countries/regions from where participants can join this meeting. ',
                            }),
                          ),
                          denied_list: Type.Optional(
                            Type.Array(Type.String(), {
                              description:
                                'List of countries/regions from where participants can not join this meeting. ',
                            }),
                          ),
                          enable: Type.Optional(
                            Type.Boolean({
                              description:
                                '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                            }),
                          ),
                          method: Type.Optional(
                            Type.Union([Type.Literal('approve'), Type.Literal('deny')], {
                              description:
                                'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                            }),
                          ),
                        },
                        {
                          description:
                            'Approve or block users from specific regions/countries from joining this meeting. \n',
                        },
                      ),
                    ),
                    audio: Type.Optional(
                      Type.Union(
                        [Type.Literal('both'), Type.Literal('telephony'), Type.Literal('voip')],
                        {
                          description:
                            'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
                          default: 'both',
                        },
                      ),
                    ),
                    authentication_domains: Type.Optional(
                      Type.String({
                        description:
                          'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
                      }),
                    ),
                    authentication_exception: Type.Optional(
                      Type.Array(
                        Type.Object({
                          email: Type.Optional(
                            Type.String({
                              format: 'email',
                              description: 'Email address of the participant.',
                            }),
                          ),
                          name: Type.Optional(
                            Type.String({ description: 'Name of the participant.' }),
                          ),
                        }),
                        {
                          description:
                            'The participants added here will receive unique meeting invite links and bypass authentication.',
                        },
                      ),
                    ),
                    authentication_name: Type.Optional(
                      Type.String({
                        description:
                          'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                      }),
                    ),
                    authentication_option: Type.Optional(
                      Type.String({ description: 'Meeting authentication option id.' }),
                    ),
                    auto_recording: Type.Optional(
                      Type.Union(
                        [Type.Literal('local'), Type.Literal('cloud'), Type.Literal('none')],
                        {
                          description:
                            'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                          default: 'none',
                        },
                      ),
                    ),
                    breakout_room: Type.Optional(
                      Type.Object(
                        {
                          enable: Type.Optional(
                            Type.Boolean({
                              description:
                                'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                            }),
                          ),
                          rooms: Type.Optional(
                            Type.Array(
                              Type.Object({
                                name: Type.Optional(
                                  Type.String({ description: 'Name of the breakout room.' }),
                                ),
                                participants: Type.Optional(
                                  Type.Array(Type.String(), {
                                    description:
                                      'Email addresses of the participants who are to be assigned to the breakout room.',
                                  }),
                                ),
                              }),
                              { description: 'Create room(s).' },
                            ),
                          ),
                        },
                        {
                          description:
                            'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
                        },
                      ),
                    ),
                    close_registration: Type.Optional(
                      Type.Boolean({
                        description: 'Close registration after event date',
                        default: false,
                      }),
                    ),
                    cn_meeting: Type.Optional(
                      Type.Boolean({ description: 'Host meeting in China.', default: false }),
                    ),
                    contact_email: Type.Optional(
                      Type.String({ description: 'Contact email for registration' }),
                    ),
                    contact_name: Type.Optional(
                      Type.String({ description: 'Contact name for registration' }),
                    ),
                    custom_keys: Type.Optional(
                      Type.Array(
                        Type.Object({
                          key: Type.Optional(
                            Type.String({
                              maxLength: 64,
                              description: 'Custom key associated with the user.',
                            }),
                          ),
                          value: Type.Optional(
                            Type.String({
                              maxLength: 256,
                              description: 'Value of the custom key associated with the user.',
                            }),
                          ),
                        }),
                        {
                          maxItems: 10,
                          description: 'Custom keys and values assigned to the meeting.',
                        },
                      ),
                    ),
                    encryption_type: Type.Optional(
                      Type.Union([Type.Literal('enhanced_encryption'), Type.Literal('e2ee')], {
                        description:
                          'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                      }),
                    ),
                    enforce_login: Type.Optional(
                      Type.Boolean({
                        description:
                          'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                      }),
                    ),
                    enforce_login_domains: Type.Optional(
                      Type.String({
                        description:
                          'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                      }),
                    ),
                    global_dial_in_countries: Type.Optional(
                      Type.Array(Type.String(), {
                        description: 'List of global dial-in countries',
                      }),
                    ),
                    global_dial_in_numbers: Type.Optional(
                      Type.Array(
                        Type.Object({
                          city: Type.Optional(
                            Type.String({
                              description: 'City of the number, if any. For example, Chicago.',
                            }),
                          ),
                          country: Type.Optional(
                            Type.String({ description: 'Country code. For example, BR.' }),
                          ),
                          country_name: Type.Optional(
                            Type.String({
                              description: 'Full name of country. For example, Brazil.',
                            }),
                          ),
                          number: Type.Optional(
                            Type.String({
                              description: 'Phone number. For example, +1 2332357613.',
                            }),
                          ),
                          type: Type.Optional(
                            Type.Union([Type.Literal('toll'), Type.Literal('tollfree')], {
                              description: 'Type of number. ',
                            }),
                          ),
                        }),
                        { description: 'Global Dial-in Countries/Regions' },
                      ),
                    ),
                    host_video: Type.Optional(
                      Type.Boolean({ description: 'Start video when the host joins the meeting.' }),
                    ),
                    in_meeting: Type.Optional(
                      Type.Boolean({ description: 'Host meeting in India.', default: false }),
                    ),
                    jbh_time: Type.Optional(
                      Type.Union([Type.Literal(0), Type.Literal(5), Type.Literal(10)], {
                        description:
                          'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
                      }),
                    ),
                    join_before_host: Type.Optional(
                      Type.Boolean({
                        description:
                          'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
                        default: false,
                      }),
                    ),
                    language_interpretation: Type.Optional(
                      Type.Object({
                        enable: Type.Optional(Type.Boolean()),
                        interpreters: Type.Optional(
                          Type.Array(
                            Type.Object({
                              email: Type.Optional(
                                Type.String({
                                  format: 'email',
                                  description: 'Email address of the interpreter.',
                                }),
                              ),
                              languages: Type.Optional(
                                Type.String({
                                  description:
                                    'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                                }),
                              ),
                            }),
                            { description: 'Information associated with the interpreter.' },
                          ),
                        ),
                      }),
                    ),
                    meeting_authentication: Type.Optional(
                      Type.Boolean({
                        description: '`true`- Only authenticated users can join meetings.',
                      }),
                    ),
                    mute_upon_entry: Type.Optional(
                      Type.Boolean({
                        description: 'Mute participants upon entry.',
                        default: false,
                      }),
                    ),
                    participant_video: Type.Optional(
                      Type.Boolean({
                        description: 'Start video when participants join the meeting.',
                      }),
                    ),
                    registrants_confirmation_email: Type.Optional(
                      Type.Boolean({
                        description:
                          'Send confirmation email to registrants upon successful registration.',
                      }),
                    ),
                    registrants_email_notification: Type.Optional(
                      Type.Boolean({
                        description:
                          'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                      }),
                    ),
                    registration_type: Type.Optional(
                      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
                        description:
                          'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
                        default: 1,
                      }),
                    ),
                    show_share_button: Type.Optional(
                      Type.Boolean({
                        description:
                          'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                      }),
                    ),
                    use_pmi: Type.Optional(
                      Type.Boolean({
                        description:
                          'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
                        default: false,
                      }),
                    ),
                    waiting_room: Type.Optional(
                      Type.Boolean({ description: 'Enable waiting room', default: false }),
                    ),
                    watermark: Type.Optional(
                      Type.Boolean({
                        description: 'Add watermark when viewing a shared screen.',
                        default: false,
                      }),
                    ),
                  },
                  { description: 'Meeting settings.' },
                ),
                Type.Object({
                  registrants_confirmation_email: Type.Optional(
                    Type.Boolean({ description: 'Send confirmation Email to Registrants' }),
                  ),
                }),
              ]),
            ),
            start_time: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  "Meeting start time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss'Z'\", always use GMT time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss\", you should use local time and  specify the time zone. Only used for scheduled meetings and recurring meetings with a fixed time.",
              }),
            ),
            template_id: Type.Optional(
              Type.String({
                description:
                  'Unique identifier of the meeting template. \n\nUse this field if you would like to [schedule the meeting from a meeting template](https://support.zoom.us/hc/en-us/articles/360036559151-Meeting-templates#h_86f06cff-0852-4998-81c5-c83663c176fb). You can retrieve the value of this field by calling the [List meeting templates]() API.',
              }),
            ),
            timezone: Type.Optional(
              Type.String({
                description:
                  'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
              }),
            ),
            topic: Type.Optional(Type.String({ description: 'Meeting topic.' })),
            tracking_fields: Type.Optional(
              Type.Array(
                Type.Object({
                  field: Type.Optional(Type.String({ description: 'Tracking fields type' })),
                  value: Type.Optional(Type.String({ description: 'Tracking fields value' })),
                }),
                { description: 'Tracking fields' },
              ),
            ),
            type: Type.Optional(
              Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(8)], {
                description:
                  'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with a fixed time.',
                default: 2,
              }),
            ),
          },
          { description: 'Base object for sessions.' },
        ),
      ]),
    ),
    tbValidator(
      'form',
      Type.Intersect([
        Type.Object({
          schedule_for: Type.Optional(
            Type.String({
              description: 'Email or userId if you want to schedule meeting for another user.',
            }),
          ),
        }),
        Type.Object(
          {
            agenda: Type.Optional(
              Type.String({ maxLength: 2000, description: 'Meeting description.' }),
            ),
            duration: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            password: Type.Optional(
              Type.String({
                maxLength: 10,
                description:
                  'Meeting passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
              }),
            ),
            recurrence: Type.Optional(
              Type.Object(
                {
                  end_date_time: Type.Optional(
                    Type.String({
                      format: 'date-time',
                      description:
                        'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                    }),
                  ),
                  end_times: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) <= 365,
                        () => 'must be <= 365',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  monthly_day: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  monthly_week: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal(-1),
                        Type.Literal(1),
                        Type.Literal(2),
                        Type.Literal(3),
                        Type.Literal(4),
                      ],
                      {
                        description:
                          "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                      },
                    ),
                  ),
                  monthly_week_day: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal(1),
                        Type.Literal(2),
                        Type.Literal(3),
                        Type.Literal(4),
                        Type.Literal(5),
                        Type.Literal(6),
                        Type.Literal(7),
                      ],
                      {
                        description:
                          "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                      },
                    ),
                  ),
                  repeat_interval: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  type: Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
                    description:
                      'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
                  }),
                  weekly_days: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('1'),
                        Type.Literal('2'),
                        Type.Literal('3'),
                        Type.Literal('4'),
                        Type.Literal('5'),
                        Type.Literal('6'),
                        Type.Literal('7'),
                      ],
                      {
                        description:
                          'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
                        default: '1',
                      },
                    ),
                  ),
                },
                {
                  description:
                    'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
                },
              ),
            ),
            settings: Type.Optional(
              Type.Intersect([
                Type.Object(
                  {
                    allow_multiple_devices: Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    ),
                    alternative_hosts: Type.Optional(
                      Type.String({
                        description:
                          "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
                      }),
                    ),
                    alternative_hosts_email_notification: Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                          default: 'true',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    ),
                    approval_type: Type.Optional(
                      Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
                        description:
                          'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                        default: 2,
                      }),
                    ),
                    approved_or_denied_countries_or_regions: Type.Optional(
                      Type.Object(
                        {
                          approved_list: Type.Optional(
                            Type.Array(Type.String(), {
                              description:
                                'List of countries/regions from where participants can join this meeting. ',
                            }),
                          ),
                          denied_list: Type.Optional(
                            Type.Array(Type.String(), {
                              description:
                                'List of countries/regions from where participants can not join this meeting. ',
                            }),
                          ),
                          enable: Type.Optional(
                            Codec(
                              Type.String({
                                pattern:
                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                              }),
                            )
                              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                              .Encode((value) => (value ? 'true' : 'false')),
                          ),
                          method: Type.Optional(
                            Type.Union([Type.Literal('approve'), Type.Literal('deny')], {
                              description:
                                'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                            }),
                          ),
                        },
                        {
                          description:
                            'Approve or block users from specific regions/countries from joining this meeting. \n',
                        },
                      ),
                    ),
                    audio: Type.Optional(
                      Type.Union(
                        [Type.Literal('both'), Type.Literal('telephony'), Type.Literal('voip')],
                        {
                          description:
                            'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
                          default: 'both',
                        },
                      ),
                    ),
                    authentication_domains: Type.Optional(
                      Type.String({
                        description:
                          'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
                      }),
                    ),
                    authentication_exception: Type.Optional(
                      Type.Array(
                        Type.Object({
                          email: Type.Optional(
                            Type.String({
                              format: 'email',
                              description: 'Email address of the participant.',
                            }),
                          ),
                          name: Type.Optional(
                            Type.String({ description: 'Name of the participant.' }),
                          ),
                        }),
                        {
                          description:
                            'The participants added here will receive unique meeting invite links and bypass authentication.',
                        },
                      ),
                    ),
                    authentication_name: Type.Optional(
                      Type.String({
                        description:
                          'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                      }),
                    ),
                    authentication_option: Type.Optional(
                      Type.String({ description: 'Meeting authentication option id.' }),
                    ),
                    auto_recording: Type.Optional(
                      Type.Union(
                        [Type.Literal('local'), Type.Literal('cloud'), Type.Literal('none')],
                        {
                          description:
                            'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                          default: 'none',
                        },
                      ),
                    ),
                    breakout_room: Type.Optional(
                      Type.Object(
                        {
                          enable: Type.Optional(
                            Codec(
                              Type.String({
                                pattern:
                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                              }),
                            )
                              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                              .Encode((value) => (value ? 'true' : 'false')),
                          ),
                          rooms: Type.Optional(
                            Type.Array(
                              Type.Object({
                                name: Type.Optional(
                                  Type.String({ description: 'Name of the breakout room.' }),
                                ),
                                participants: Type.Optional(
                                  Type.Array(Type.String(), {
                                    description:
                                      'Email addresses of the participants who are to be assigned to the breakout room.',
                                  }),
                                ),
                              }),
                              { description: 'Create room(s).' },
                            ),
                          ),
                        },
                        {
                          description:
                            'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
                        },
                      ),
                    ),
                    close_registration: Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                          default: 'false',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    ),
                    cn_meeting: Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                          default: 'false',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    ),
                    contact_email: Type.Optional(
                      Type.String({ description: 'Contact email for registration' }),
                    ),
                    contact_name: Type.Optional(
                      Type.String({ description: 'Contact name for registration' }),
                    ),
                    custom_keys: Type.Optional(
                      Type.Array(
                        Type.Object({
                          key: Type.Optional(
                            Type.String({
                              maxLength: 64,
                              description: 'Custom key associated with the user.',
                            }),
                          ),
                          value: Type.Optional(
                            Type.String({
                              maxLength: 256,
                              description: 'Value of the custom key associated with the user.',
                            }),
                          ),
                        }),
                        {
                          maxItems: 10,
                          description: 'Custom keys and values assigned to the meeting.',
                        },
                      ),
                    ),
                    encryption_type: Type.Optional(
                      Type.Union([Type.Literal('enhanced_encryption'), Type.Literal('e2ee')], {
                        description:
                          'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                      }),
                    ),
                    enforce_login: Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    ),
                    enforce_login_domains: Type.Optional(
                      Type.String({
                        description:
                          'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                      }),
                    ),
                    global_dial_in_countries: Type.Optional(
                      Type.Array(Type.String(), {
                        description: 'List of global dial-in countries',
                      }),
                    ),
                    global_dial_in_numbers: Type.Optional(
                      Type.Array(
                        Type.Object({
                          city: Type.Optional(
                            Type.String({
                              description: 'City of the number, if any. For example, Chicago.',
                            }),
                          ),
                          country: Type.Optional(
                            Type.String({ description: 'Country code. For example, BR.' }),
                          ),
                          country_name: Type.Optional(
                            Type.String({
                              description: 'Full name of country. For example, Brazil.',
                            }),
                          ),
                          number: Type.Optional(
                            Type.String({
                              description: 'Phone number. For example, +1 2332357613.',
                            }),
                          ),
                          type: Type.Optional(
                            Type.Union([Type.Literal('toll'), Type.Literal('tollfree')], {
                              description: 'Type of number. ',
                            }),
                          ),
                        }),
                        { description: 'Global Dial-in Countries/Regions' },
                      ),
                    ),
                    host_video: Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    ),
                    in_meeting: Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                          default: 'false',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    ),
                    jbh_time: Type.Optional(
                      Type.Union([Type.Literal(0), Type.Literal(5), Type.Literal(10)], {
                        description:
                          'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
                      }),
                    ),
                    join_before_host: Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                          default: 'false',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    ),
                    language_interpretation: Type.Optional(
                      Type.Object({
                        enable: Type.Optional(
                          Codec(
                            Type.String({
                              pattern:
                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                            }),
                          )
                            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                            .Encode((value) => (value ? 'true' : 'false')),
                        ),
                        interpreters: Type.Optional(
                          Type.Array(
                            Type.Object({
                              email: Type.Optional(
                                Type.String({
                                  format: 'email',
                                  description: 'Email address of the interpreter.',
                                }),
                              ),
                              languages: Type.Optional(
                                Type.String({
                                  description:
                                    'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                                }),
                              ),
                            }),
                            { description: 'Information associated with the interpreter.' },
                          ),
                        ),
                      }),
                    ),
                    meeting_authentication: Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    ),
                    mute_upon_entry: Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                          default: 'false',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    ),
                    participant_video: Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    ),
                    registrants_confirmation_email: Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    ),
                    registrants_email_notification: Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    ),
                    registration_type: Type.Optional(
                      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
                        description:
                          'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
                        default: 1,
                      }),
                    ),
                    show_share_button: Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    ),
                    use_pmi: Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                          default: 'false',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    ),
                    waiting_room: Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                          default: 'false',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    ),
                    watermark: Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                          default: 'false',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    ),
                  },
                  { description: 'Meeting settings.' },
                ),
                Type.Object({
                  registrants_confirmation_email: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                }),
              ]),
            ),
            start_time: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  "Meeting start time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss'Z'\", always use GMT time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss\", you should use local time and  specify the time zone. Only used for scheduled meetings and recurring meetings with a fixed time.",
              }),
            ),
            template_id: Type.Optional(
              Type.String({
                description:
                  'Unique identifier of the meeting template. \n\nUse this field if you would like to [schedule the meeting from a meeting template](https://support.zoom.us/hc/en-us/articles/360036559151-Meeting-templates#h_86f06cff-0852-4998-81c5-c83663c176fb). You can retrieve the value of this field by calling the [List meeting templates]() API.',
              }),
            ),
            timezone: Type.Optional(
              Type.String({
                description:
                  'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
              }),
            ),
            topic: Type.Optional(Type.String({ description: 'Meeting topic.' })),
            tracking_fields: Type.Optional(
              Type.Array(
                Type.Object({
                  field: Type.Optional(Type.String({ description: 'Tracking fields type' })),
                  value: Type.Optional(Type.String({ description: 'Tracking fields value' })),
                }),
                { description: 'Tracking fields' },
              ),
            ),
            type: Type.Optional(
              Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(8)], {
                description:
                  'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with a fixed time.',
                default: 2,
              }),
            ),
          },
          { description: 'Base object for sessions.' },
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/meetings/:meetingId/batch_polls',
    tbValidator('param', Type.Object({ meetingId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        questions: Type.Optional(
          Type.Array(
            Type.Object({
              answers: Type.Optional(
                Type.Array(Type.String(), { description: 'Possible answers for the question.' }),
              ),
              name: Type.Optional(Type.String({ description: 'Name of the question.' })),
              type: Type.Optional(
                Type.Union([Type.Literal('single'), Type.Literal('multiple')], {
                  description:
                    'Question type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                }),
              ),
            }),
          ),
        ),
        title: Type.Optional(Type.String({ description: 'Meeting Poll Title.' })),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        questions: Type.Optional(
          Type.Array(
            Type.Object({
              answers: Type.Optional(
                Type.Array(Type.String(), { description: 'Possible answers for the question.' }),
              ),
              name: Type.Optional(Type.String({ description: 'Name of the question.' })),
              type: Type.Optional(
                Type.Union([Type.Literal('single'), Type.Literal('multiple')], {
                  description:
                    'Question type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                }),
              ),
            }),
          ),
        ),
        title: Type.Optional(Type.String({ description: 'Meeting Poll Title.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/invitation',
    tbValidator(
      'param',
      Type.Object({
        meetingId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/livestream',
    tbValidator('param', Type.Object({ meetingId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/meetings/:meetingId/livestream',
    tbValidator(
      'param',
      Type.Object({
        meetingId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          page_url: Type.Optional(
            Type.String({
              format: 'uri',
              maxLength: 1024,
              description: 'The livestream page URL.',
            }),
          ),
          stream_key: Type.String({ maxLength: 512, description: 'Stream name and key.' }),
          stream_url: Type.String({ maxLength: 1024, description: 'Streaming URL.' }),
        },
        { description: 'Meeting live stream.' },
      ),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          page_url: Type.Optional(
            Type.String({
              format: 'uri',
              maxLength: 1024,
              description: 'The livestream page URL.',
            }),
          ),
          stream_key: Type.String({ maxLength: 512, description: 'Stream name and key.' }),
          stream_url: Type.String({ maxLength: 1024, description: 'Streaming URL.' }),
        },
        { description: 'Meeting live stream.' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/meetings/:meetingId/livestream/status',
    tbValidator(
      'param',
      Type.Object({
        meetingId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          action: Type.Optional(
            Type.Union([Type.Literal('start'), Type.Literal('stop')], {
              description:
                'Update the status of a livestream.\n\nThe value can be one of the following:<br>\n`start`: Start a live stream. <br>\n`stop`: Stop an ongoing live stream.',
            }),
          ),
          settings: Type.Optional(
            Type.Object(
              {
                active_speaker_name: Type.Optional(
                  Type.Boolean({
                    description: 'Display the name of the active speaker during a live stream.',
                  }),
                ),
                display_name: Type.Optional(
                  Type.String({
                    minLength: 1,
                    maxLength: 50,
                    description: 'Display name of the live stream.',
                  }),
                ),
              },
              {
                description:
                  'Update the settings of a live streaming session. The settings can only be updated for a live stream that has been stopped. You can not update the settings of an ongoing live stream.',
              },
            ),
          ),
        },
        { description: 'Meeting live stream status.' },
      ),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          action: Type.Optional(
            Type.Union([Type.Literal('start'), Type.Literal('stop')], {
              description:
                'Update the status of a livestream.\n\nThe value can be one of the following:<br>\n`start`: Start a live stream. <br>\n`stop`: Stop an ongoing live stream.',
            }),
          ),
          settings: Type.Optional(
            Type.Object(
              {
                active_speaker_name: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                display_name: Type.Optional(
                  Type.String({
                    minLength: 1,
                    maxLength: 50,
                    description: 'Display name of the live stream.',
                  }),
                ),
              },
              {
                description:
                  'Update the settings of a live streaming session. The settings can only be updated for a live stream that has been stopped. You can not update the settings of an ongoing live stream.',
              },
            ),
          ),
        },
        { description: 'Meeting live stream status.' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/polls',
    tbValidator(
      'param',
      Type.Object({
        meetingId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/meetings/:meetingId/polls',
    tbValidator(
      'param',
      Type.Object({
        meetingId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          questions: Type.Optional(
            Type.Array(
              Type.Object({
                answers: Type.Optional(
                  Type.Array(Type.String(), { description: 'Answers to the questions' }),
                ),
                name: Type.Optional(
                  Type.String({ description: 'Question to be asked to the attendees.' }),
                ),
                type: Type.Optional(
                  Type.Union([Type.Literal('single'), Type.Literal('multiple')], {
                    description:
                      'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                  }),
                ),
              }),
              { description: 'Array of Polls' },
            ),
          ),
          title: Type.Optional(Type.String({ description: 'Title for the poll.' })),
        },
        { description: 'Poll' },
      ),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          questions: Type.Optional(
            Type.Array(
              Type.Object({
                answers: Type.Optional(
                  Type.Array(Type.String(), { description: 'Answers to the questions' }),
                ),
                name: Type.Optional(
                  Type.String({ description: 'Question to be asked to the attendees.' }),
                ),
                type: Type.Optional(
                  Type.Union([Type.Literal('single'), Type.Literal('multiple')], {
                    description:
                      'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                  }),
                ),
              }),
              { description: 'Array of Polls' },
            ),
          ),
          title: Type.Optional(Type.String({ description: 'Title for the poll.' })),
        },
        { description: 'Poll' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/polls/:pollId',
    tbValidator(
      'param',
      Type.Object({
        meetingId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        pollId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/meetings/:meetingId/polls/:pollId',
    tbValidator(
      'param',
      Type.Object({
        meetingId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        pollId: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          questions: Type.Optional(
            Type.Array(
              Type.Object({
                answers: Type.Optional(
                  Type.Array(Type.String(), { description: 'Answers to the questions' }),
                ),
                name: Type.Optional(
                  Type.String({ description: 'Question to be asked to the attendees.' }),
                ),
                type: Type.Optional(
                  Type.Union([Type.Literal('single'), Type.Literal('multiple')], {
                    description:
                      'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                  }),
                ),
              }),
              { description: 'Array of Polls' },
            ),
          ),
          title: Type.Optional(Type.String({ description: 'Title for the poll.' })),
        },
        { description: 'Poll' },
      ),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          questions: Type.Optional(
            Type.Array(
              Type.Object({
                answers: Type.Optional(
                  Type.Array(Type.String(), { description: 'Answers to the questions' }),
                ),
                name: Type.Optional(
                  Type.String({ description: 'Question to be asked to the attendees.' }),
                ),
                type: Type.Optional(
                  Type.Union([Type.Literal('single'), Type.Literal('multiple')], {
                    description:
                      'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                  }),
                ),
              }),
              { description: 'Array of Polls' },
            ),
          ),
          title: Type.Optional(Type.String({ description: 'Title for the poll.' })),
        },
        { description: 'Poll' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/meetings/:meetingId/polls/:pollId',
    tbValidator(
      'param',
      Type.Object({
        meetingId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        pollId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/recordings',
    tbValidator('param', Type.Object({ meetingId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        include_fields: Type.Optional(Type.String()),
        ttl: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 604800,
              () => 'must be <= 604800',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/meetings/:meetingId/recordings',
    tbValidator('param', Type.Object({ meetingId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        action: Type.Optional(
          Type.Union([Type.Literal('trash'), Type.Literal('delete')], { default: 'trash' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/recordings/registrants',
    tbValidator(
      'param',
      Type.Object({
        meetingId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(
          Type.Union([Type.Literal('pending'), Type.Literal('approved'), Type.Literal('denied')], {
            default: 'approved',
          }),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 300,
              () => 'must be <= 300',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_number: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        next_page_token: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/meetings/:meetingId/recordings/registrants',
    tbValidator(
      'param',
      Type.Object({
        meetingId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          address: Type.Optional(Type.String({ description: "Registrant's address." })),
          city: Type.Optional(Type.String({ description: "Registrant's city." })),
          comments: Type.Optional(
            Type.String({
              description:
                'A field that allows registrants to provide any questions or comments that they might have.',
            }),
          ),
          country: Type.Optional(
            Type.String({
              description:
                "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
            }),
          ),
          custom_questions: Type.Optional(
            Type.Array(
              Type.Object(
                { title: Type.Optional(Type.String()), value: Type.Optional(Type.String()) },
                { description: 'Custom Question.' },
              ),
              { description: 'Custom questions.' },
            ),
          ),
          email: Type.String({
            maxLength: 128,
            description: 'A valid email address of the registrant.',
          }),
          first_name: Type.String({ maxLength: 64, description: "Registrant's first name." }),
          industry: Type.Optional(Type.String({ description: "Registrant's Industry." })),
          job_title: Type.Optional(Type.String({ description: "Registrant's job title." })),
          last_name: Type.Optional(
            Type.String({ maxLength: 64, description: "Registrant's last name." }),
          ),
          no_of_employees: Type.Optional(
            Type.String({
              description:
                'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
            }),
          ),
          org: Type.Optional(Type.String({ description: "Registrant's Organization." })),
          phone: Type.Optional(Type.String({ description: "Registrant's Phone number." })),
          purchasing_time_frame: Type.Optional(
            Type.String({
              description:
                'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
            }),
          ),
          role_in_purchase_process: Type.Optional(
            Type.String({
              description:
                'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
            }),
          ),
          state: Type.Optional(Type.String({ description: "Registrant's State/Province." })),
          zip: Type.Optional(Type.String({ description: "Registrant's Zip/Postal Code." })),
        },
        { description: 'Registrant base object.' },
      ),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          address: Type.Optional(Type.String({ description: "Registrant's address." })),
          city: Type.Optional(Type.String({ description: "Registrant's city." })),
          comments: Type.Optional(
            Type.String({
              description:
                'A field that allows registrants to provide any questions or comments that they might have.',
            }),
          ),
          country: Type.Optional(
            Type.String({
              description:
                "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
            }),
          ),
          custom_questions: Type.Optional(
            Type.Array(
              Type.Object(
                { title: Type.Optional(Type.String()), value: Type.Optional(Type.String()) },
                { description: 'Custom Question.' },
              ),
              { description: 'Custom questions.' },
            ),
          ),
          email: Type.String({
            maxLength: 128,
            description: 'A valid email address of the registrant.',
          }),
          first_name: Type.String({ maxLength: 64, description: "Registrant's first name." }),
          industry: Type.Optional(Type.String({ description: "Registrant's Industry." })),
          job_title: Type.Optional(Type.String({ description: "Registrant's job title." })),
          last_name: Type.Optional(
            Type.String({ maxLength: 64, description: "Registrant's last name." }),
          ),
          no_of_employees: Type.Optional(
            Type.String({
              description:
                'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
            }),
          ),
          org: Type.Optional(Type.String({ description: "Registrant's Organization." })),
          phone: Type.Optional(Type.String({ description: "Registrant's Phone number." })),
          purchasing_time_frame: Type.Optional(
            Type.String({
              description:
                'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
            }),
          ),
          role_in_purchase_process: Type.Optional(
            Type.String({
              description:
                'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
            }),
          ),
          state: Type.Optional(Type.String({ description: "Registrant's State/Province." })),
          zip: Type.Optional(Type.String({ description: "Registrant's Zip/Postal Code." })),
        },
        { description: 'Registrant base object.' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/recordings/registrants/questions',
    tbValidator('param', Type.Object({ meetingId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/meetings/:meetingId/recordings/registrants/questions',
    tbValidator('param', Type.Object({ meetingId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          custom_questions: Type.Optional(
            Type.Array(
              Type.Object({
                answers: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'Answer choices for the question. Can not be used with Short answer type.',
                  }),
                ),
                required: Type.Optional(
                  Type.Boolean({
                    description:
                      'State whether registrants are required to answer custom questions or not.',
                  }),
                ),
                title: Type.Optional(Type.String({ description: 'Title of the question.' })),
                type: Type.Optional(
                  Type.Union(
                    [Type.Literal('short'), Type.Literal('single'), Type.Literal('multiple')],
                    { description: 'The type of registration question and answers.' },
                  ),
                ),
              }),
              { description: 'Array of Registrant Custom Questions' },
            ),
          ),
          questions: Type.Optional(
            Type.Array(
              Type.Object({
                field_name: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('last_name'),
                      Type.Literal('address'),
                      Type.Literal('city'),
                      Type.Literal('country'),
                      Type.Literal('zip'),
                      Type.Literal('state'),
                      Type.Literal('phone'),
                      Type.Literal('industry'),
                      Type.Literal('org'),
                      Type.Literal('job_title'),
                      Type.Literal('purchasing_time_frame'),
                      Type.Literal('role_in_purchase_process'),
                      Type.Literal('no_of_employees'),
                      Type.Literal('comments'),
                    ],
                    { description: 'Field name.' },
                  ),
                ),
                required: Type.Optional(
                  Type.Boolean({
                    description:
                      'State whether the field is required to be answered by the registrant or not.',
                  }),
                ),
              }),
              { description: 'Array of Registrant Questions' },
            ),
          ),
        },
        { description: 'Recording Registrant Questions' },
      ),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          custom_questions: Type.Optional(
            Type.Array(
              Type.Object({
                answers: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'Answer choices for the question. Can not be used with Short answer type.',
                  }),
                ),
                required: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                title: Type.Optional(Type.String({ description: 'Title of the question.' })),
                type: Type.Optional(
                  Type.Union(
                    [Type.Literal('short'), Type.Literal('single'), Type.Literal('multiple')],
                    { description: 'The type of registration question and answers.' },
                  ),
                ),
              }),
              { description: 'Array of Registrant Custom Questions' },
            ),
          ),
          questions: Type.Optional(
            Type.Array(
              Type.Object({
                field_name: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('last_name'),
                      Type.Literal('address'),
                      Type.Literal('city'),
                      Type.Literal('country'),
                      Type.Literal('zip'),
                      Type.Literal('state'),
                      Type.Literal('phone'),
                      Type.Literal('industry'),
                      Type.Literal('org'),
                      Type.Literal('job_title'),
                      Type.Literal('purchasing_time_frame'),
                      Type.Literal('role_in_purchase_process'),
                      Type.Literal('no_of_employees'),
                      Type.Literal('comments'),
                    ],
                    { description: 'Field name.' },
                  ),
                ),
                required: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
              }),
              { description: 'Array of Registrant Questions' },
            ),
          ),
        },
        { description: 'Recording Registrant Questions' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/meetings/:meetingId/recordings/registrants/status',
    tbValidator(
      'param',
      Type.Object({
        meetingId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          action: Type.Union([Type.Literal('approve'), Type.Literal('deny')]),
          registrants: Type.Optional(
            Type.Array(Type.Object({ id: Type.Optional(Type.String()) }), {
              description: 'List of registrants',
            }),
          ),
        },
        { description: 'Registrant Status' },
      ),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          action: Type.Union([Type.Literal('approve'), Type.Literal('deny')]),
          registrants: Type.Optional(
            Type.Array(Type.Object({ id: Type.Optional(Type.String()) }), {
              description: 'List of registrants',
            }),
          ),
        },
        { description: 'Registrant Status' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/recordings/settings',
    tbValidator('param', Type.Object({ meetingId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/meetings/:meetingId/recordings/settings',
    tbValidator('param', Type.Object({ meetingId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        approval_type: Type.Optional(
          Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
            description:
              'Approval type for the registration.<br>\n`0`- Automatically approve the registration when a user registers.<br>\n`1` - Manually approve or deny the registration of a user.<br>\n`2` - No registration required to view the recording.',
          }),
        ),
        authentication_domains: Type.Optional(
          Type.String({ description: 'Authentication domains.' }),
        ),
        authentication_option: Type.Optional(
          Type.String({ description: 'Authentication Options.' }),
        ),
        on_demand: Type.Optional(
          Type.Boolean({
            description: 'Determine whether registration  isrequired to view the recording.',
          }),
        ),
        password: Type.Optional(
          Type.String({
            minLength: 8,
            maxLength: 10,
            description:
              'Enable password protection for the recording by setting a password. The password must have a minimum of **eight** characters with a mix of numbers, letters and special characters.<br><br>\n**Note:** If the account owner or the admin has set minimum password strength requirements for recordings via Account Settings, the password value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
          }),
        ),
        recording_authentication: Type.Optional(
          Type.Boolean({ description: 'Only authenticated users can view.' }),
        ),
        send_email_to_host: Type.Optional(
          Type.Boolean({
            description:
              'Send an email to host when someone registers to view the recording. This applies for On-demand recordings only.',
          }),
        ),
        share_recording: Type.Optional(
          Type.Union([Type.Literal('publicly'), Type.Literal('internally'), Type.Literal('none')], {
            description: 'Determine how the meeting recording is shared.',
          }),
        ),
        show_social_share_buttons: Type.Optional(
          Type.Boolean({
            description:
              'Show social share buttons on registration page. This applies for On-demand recordings only.',
          }),
        ),
        topic: Type.Optional(Type.String({ description: 'Name of the recording.' })),
        viewer_download: Type.Optional(
          Type.Boolean({
            description: 'Determine whether a viewer can download the recording file or not.',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        approval_type: Type.Optional(
          Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
            description:
              'Approval type for the registration.<br>\n`0`- Automatically approve the registration when a user registers.<br>\n`1` - Manually approve or deny the registration of a user.<br>\n`2` - No registration required to view the recording.',
          }),
        ),
        authentication_domains: Type.Optional(
          Type.String({ description: 'Authentication domains.' }),
        ),
        authentication_option: Type.Optional(
          Type.String({ description: 'Authentication Options.' }),
        ),
        on_demand: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        password: Type.Optional(
          Type.String({
            minLength: 8,
            maxLength: 10,
            description:
              'Enable password protection for the recording by setting a password. The password must have a minimum of **eight** characters with a mix of numbers, letters and special characters.<br><br>\n**Note:** If the account owner or the admin has set minimum password strength requirements for recordings via Account Settings, the password value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
          }),
        ),
        recording_authentication: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        send_email_to_host: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        share_recording: Type.Optional(
          Type.Union([Type.Literal('publicly'), Type.Literal('internally'), Type.Literal('none')], {
            description: 'Determine how the meeting recording is shared.',
          }),
        ),
        show_social_share_buttons: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        topic: Type.Optional(Type.String({ description: 'Name of the recording.' })),
        viewer_download: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/meetings/:meetingId/recordings/status',
    tbValidator('param', Type.Object({ meetingId: Type.String() })),
    tbValidator('json', Type.Object({ action: Type.Optional(Type.Literal('recover')) })),
    tbValidator('form', Type.Object({ action: Type.Optional(Type.Literal('recover')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/meetings/:meetingId/recordings/:recordingId',
    tbValidator('param', Type.Object({ meetingId: Type.String(), recordingId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        action: Type.Optional(
          Type.Union([Type.Literal('trash'), Type.Literal('delete')], { default: 'trash' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/meetings/:meetingId/recordings/:recordingId/status',
    tbValidator('param', Type.Object({ meetingId: Type.String(), recordingId: Type.String() })),
    tbValidator('json', Type.Object({ action: Type.Optional(Type.Literal('recover')) })),
    tbValidator('form', Type.Object({ action: Type.Optional(Type.Literal('recover')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/registrants',
    tbValidator(
      'param',
      Type.Object({
        meetingId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        occurrence_id: Type.Optional(Type.String()),
        status: Type.Optional(
          Type.Union([Type.Literal('pending'), Type.Literal('approved'), Type.Literal('denied')], {
            default: 'approved',
          }),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 300,
              () => 'must be <= 300',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_number: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        next_page_token: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/meetings/:meetingId/registrants',
    tbValidator(
      'param',
      Type.Object({
        meetingId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ occurrence_ids: Type.Optional(Type.String()) })),
    tbValidator(
      'json',
      Type.Intersect(
        [
          Type.Object(
            {
              address: Type.Optional(Type.String({ description: "Registrant's address." })),
              city: Type.Optional(Type.String({ description: "Registrant's city." })),
              comments: Type.Optional(
                Type.String({
                  description:
                    'A field that allows registrants to provide any questions or comments that they might have.',
                }),
              ),
              country: Type.Optional(
                Type.String({
                  description:
                    "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                }),
              ),
              custom_questions: Type.Optional(
                Type.Array(
                  Type.Object(
                    { title: Type.Optional(Type.String()), value: Type.Optional(Type.String()) },
                    { description: 'Custom Question.' },
                  ),
                  { description: 'Custom questions.' },
                ),
              ),
              email: Type.String({
                maxLength: 128,
                description: 'A valid email address of the registrant.',
              }),
              first_name: Type.String({ maxLength: 64, description: "Registrant's first name." }),
              industry: Type.Optional(Type.String({ description: "Registrant's Industry." })),
              job_title: Type.Optional(Type.String({ description: "Registrant's job title." })),
              last_name: Type.Optional(
                Type.String({ maxLength: 64, description: "Registrant's last name." }),
              ),
              no_of_employees: Type.Optional(
                Type.String({
                  description:
                    'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                }),
              ),
              org: Type.Optional(Type.String({ description: "Registrant's Organization." })),
              phone: Type.Optional(Type.String({ description: "Registrant's Phone number." })),
              purchasing_time_frame: Type.Optional(
                Type.String({
                  description:
                    'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                }),
              ),
              role_in_purchase_process: Type.Optional(
                Type.String({
                  description:
                    'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                }),
              ),
              state: Type.Optional(Type.String({ description: "Registrant's State/Province." })),
              zip: Type.Optional(Type.String({ description: "Registrant's Zip/Postal Code." })),
            },
            { description: 'Registrant base object.' },
          ),
          Type.Object({
            language: Type.Optional(
              Type.String({
                description:
                  "Registrant's language preference for confirmation  emails. The value can be one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.",
              }),
            ),
          }),
          Type.Object({ auto_approve: Type.Optional(Type.Boolean()) }),
        ],
        { description: ' Registrant.' },
      ),
    ),
    tbValidator(
      'form',
      Type.Intersect(
        [
          Type.Object(
            {
              address: Type.Optional(Type.String({ description: "Registrant's address." })),
              city: Type.Optional(Type.String({ description: "Registrant's city." })),
              comments: Type.Optional(
                Type.String({
                  description:
                    'A field that allows registrants to provide any questions or comments that they might have.',
                }),
              ),
              country: Type.Optional(
                Type.String({
                  description:
                    "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                }),
              ),
              custom_questions: Type.Optional(
                Type.Array(
                  Type.Object(
                    { title: Type.Optional(Type.String()), value: Type.Optional(Type.String()) },
                    { description: 'Custom Question.' },
                  ),
                  { description: 'Custom questions.' },
                ),
              ),
              email: Type.String({
                maxLength: 128,
                description: 'A valid email address of the registrant.',
              }),
              first_name: Type.String({ maxLength: 64, description: "Registrant's first name." }),
              industry: Type.Optional(Type.String({ description: "Registrant's Industry." })),
              job_title: Type.Optional(Type.String({ description: "Registrant's job title." })),
              last_name: Type.Optional(
                Type.String({ maxLength: 64, description: "Registrant's last name." }),
              ),
              no_of_employees: Type.Optional(
                Type.String({
                  description:
                    'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                }),
              ),
              org: Type.Optional(Type.String({ description: "Registrant's Organization." })),
              phone: Type.Optional(Type.String({ description: "Registrant's Phone number." })),
              purchasing_time_frame: Type.Optional(
                Type.String({
                  description:
                    'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                }),
              ),
              role_in_purchase_process: Type.Optional(
                Type.String({
                  description:
                    'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                }),
              ),
              state: Type.Optional(Type.String({ description: "Registrant's State/Province." })),
              zip: Type.Optional(Type.String({ description: "Registrant's Zip/Postal Code." })),
            },
            { description: 'Registrant base object.' },
          ),
          Type.Object({
            language: Type.Optional(
              Type.String({
                description:
                  "Registrant's language preference for confirmation  emails. The value can be one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.",
              }),
            ),
          }),
          Type.Object({
            auto_approve: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
          }),
        ],
        { description: ' Registrant.' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/registrants/questions',
    tbValidator(
      'param',
      Type.Object({
        meetingId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/meetings/:meetingId/registrants/questions',
    tbValidator(
      'param',
      Type.Object({
        meetingId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          custom_questions: Type.Optional(
            Type.Array(
              Type.Object({
                answers: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'Answer choices for the question. Can not be used for `short` question type as this type of question requires registrants to type out the answer.',
                  }),
                ),
                required: Type.Optional(
                  Type.Boolean({
                    description:
                      'Indicates whether or not the custom question is required to be answered by participants or not.',
                  }),
                ),
                title: Type.Optional(Type.String({ description: 'Title of the custom question.' })),
                type: Type.Optional(
                  Type.Union([Type.Literal('short'), Type.Literal('single')], {
                    description: 'Type of the question being asked.',
                  }),
                ),
              }),
              { description: 'Array of Registrant Custom Questions' },
            ),
          ),
          questions: Type.Optional(
            Type.Array(
              Type.Object({
                field_name: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('address'),
                      Type.Literal('city'),
                      Type.Literal('country'),
                      Type.Literal('zip'),
                      Type.Literal('state'),
                      Type.Literal('phone'),
                      Type.Literal('industry'),
                      Type.Literal('org'),
                      Type.Literal('job_title'),
                      Type.Literal('purchasing_time_frame'),
                      Type.Literal('role_in_purchase_process'),
                      Type.Literal('no_of_employees'),
                      Type.Literal('comments'),
                    ],
                    { description: 'Field name of the question.' },
                  ),
                ),
                required: Type.Optional(
                  Type.Boolean({
                    description:
                      'Indicates whether or not the displayed fields are required to be filled out by registrants.',
                  }),
                ),
              }),
              { description: 'Array of Registrant Questions' },
            ),
          ),
        },
        { description: 'Meeting Registrant Questions' },
      ),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          custom_questions: Type.Optional(
            Type.Array(
              Type.Object({
                answers: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'Answer choices for the question. Can not be used for `short` question type as this type of question requires registrants to type out the answer.',
                  }),
                ),
                required: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                title: Type.Optional(Type.String({ description: 'Title of the custom question.' })),
                type: Type.Optional(
                  Type.Union([Type.Literal('short'), Type.Literal('single')], {
                    description: 'Type of the question being asked.',
                  }),
                ),
              }),
              { description: 'Array of Registrant Custom Questions' },
            ),
          ),
          questions: Type.Optional(
            Type.Array(
              Type.Object({
                field_name: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('address'),
                      Type.Literal('city'),
                      Type.Literal('country'),
                      Type.Literal('zip'),
                      Type.Literal('state'),
                      Type.Literal('phone'),
                      Type.Literal('industry'),
                      Type.Literal('org'),
                      Type.Literal('job_title'),
                      Type.Literal('purchasing_time_frame'),
                      Type.Literal('role_in_purchase_process'),
                      Type.Literal('no_of_employees'),
                      Type.Literal('comments'),
                    ],
                    { description: 'Field name of the question.' },
                  ),
                ),
                required: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
              }),
              { description: 'Array of Registrant Questions' },
            ),
          ),
        },
        { description: 'Meeting Registrant Questions' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/meetings/:meetingId/registrants/status',
    tbValidator(
      'param',
      Type.Object({
        meetingId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ occurrence_id: Type.Optional(Type.String()) })),
    tbValidator(
      'json',
      Type.Object({
        action: Type.Union(
          [Type.Literal('approve'), Type.Literal('cancel'), Type.Literal('deny')],
          {
            description:
              "Registrant Status:<br>`approve` - Approve registrant.<br>`cancel` - Cancel previously approved registrant's registration.<br>`deny` - Deny registrant.",
          },
        ),
        registrants: Type.Optional(
          Type.Array(
            Type.Object({ email: Type.Optional(Type.String()), id: Type.Optional(Type.String()) }),
            { description: 'List of registrants.' },
          ),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        action: Type.Union(
          [Type.Literal('approve'), Type.Literal('cancel'), Type.Literal('deny')],
          {
            description:
              "Registrant Status:<br>`approve` - Approve registrant.<br>`cancel` - Cancel previously approved registrant's registration.<br>`deny` - Deny registrant.",
          },
        ),
        registrants: Type.Optional(
          Type.Array(
            Type.Object({ email: Type.Optional(Type.String()), id: Type.Optional(Type.String()) }),
            { description: 'List of registrants.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/meetings/:meetingId/registrants/:registrantId',
    tbValidator(
      'param',
      Type.Object({
        meetingId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        registrantId: Type.String(),
      }),
    ),
    tbValidator('query', Type.Object({ occurrence_id: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/meetings/:meetingId/status',
    tbValidator(
      'param',
      Type.Object({
        meetingId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        action: Type.Optional(
          Type.Union([Type.Literal('end'), Type.Literal('recover')], {
            description:
              '`end` - End a meeting.<br>\n`recover` - [Recover](https://support.zoom.us/hc/en-us/articles/360038297111-Recover-a-deleted-meeting) a deleted meeting.\n',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        action: Type.Optional(
          Type.Union([Type.Literal('end'), Type.Literal('recover')], {
            description:
              '`end` - End a meeting.<br>\n`recover` - [Recover](https://support.zoom.us/hc/en-us/articles/360038297111-Recover-a-deleted-meeting) a deleted meeting.\n',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
