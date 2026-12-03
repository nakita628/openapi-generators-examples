import { t, type UnwrapSchema } from 'elysia'

export const MeetingsModel = {
  meetingParams: t.Object({ meetingId: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  meetingQuery: t.Object({
    occurrence_id: t.Optional(t.String()),
    show_previous_occurrences: t.Optional(t.Boolean()),
  }),
  meetingResponse200: t.Intersect([
    t.Object({
      assistant_id: t.Optional(
        t.String({
          description:
            'Unique identifier of the scheduler who scheduled this meeting on behalf of the host. This field is only returned if you used "schedule_for" option in the [Create a Meeting API request](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meetingcreate).',
        }),
      ),
      host_email: t.Optional(
        t.String({ format: 'email', description: 'Email address of the meeting host.' }),
      ),
      host_id: t.Optional(
        t.String({ description: 'ID of the user who is set as host of meeting.' }),
      ),
      id: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
        }),
      ),
      uuid: t.Optional(
        t.String({
          description:
            "Unique meeting ID. Each meeting instance will generate its own Meeting UUID (i.e., after a meeting ends, a new UUID will be generated for the next instance of the meeting). You can retrieve a list of UUIDs from past meeting instances using [this API](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/pastmeetings) . Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.\n",
        }),
      ),
    }),
    t.Object(
      {
        agenda: t.Optional(t.String({ maxLength: 2000, description: 'Meeting description' })),
        created_at: t.Optional(t.Date({ description: 'Time of creation. ' })),
        duration: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Meeting duration.' }),
        ),
        encrypted_password: t.Optional(
          t.String({ description: 'Encrypted passcode for third party endpoints (H323/SIP).' }),
        ),
        h323_password: t.Optional(t.String({ description: 'H.323/SIP room system passcode.' })),
        join_url: t.Optional(
          t.String({
            description:
              'URL for participants to join the meeting. This URL should only be shared with users that you would like to invite for the meeting.',
          }),
        ),
        occurrences: t.Optional(
          t.Array(
            t.Object(
              {
                duration: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Duration.' }),
                ),
                occurrence_id: t.Optional(
                  t.String({
                    description:
                      'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
                  }),
                ),
                start_time: t.Optional(t.Date({ description: 'Start time.' })),
                status: t.Optional(t.String({ description: 'Occurrence status.' })),
              },
              {
                description:
                  'Occurence object. This object is only returned for Recurring Webinars.',
              },
            ),
            { description: 'Array of occurrence objects.' },
          ),
        ),
        password: t.Optional(t.String({ description: 'Meeting passcode.' })),
        pmi: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'Personal Meeting Id. Only used for scheduled meetings and recurring meetings with no fixed time.',
          }),
        ),
        recurrence: t.Optional(
          t.Object(
            {
              end_date_time: t.Optional(
                t.Date({
                  description:
                    'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                }),
              ),
              end_times: t.Optional(
                t.Integer({
                  maximum: 365,
                  description:
                    'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
                  default: 1,
                }),
              ),
              monthly_day: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                  default: 1,
                }),
              ),
              monthly_week: t.Optional(
                t.UnionEnum([-1, 1, 2, 3, 4], {
                  description:
                    "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                  default: undefined,
                }),
              ),
              monthly_week_day: t.Optional(
                t.UnionEnum([1, 2, 3, 4, 5, 6, 7], {
                  description:
                    "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                  default: undefined,
                }),
              ),
              repeat_interval: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
                }),
              ),
              type: t.UnionEnum([1, 2, 3], {
                description:
                  'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
                default: undefined,
              }),
              weekly_days: t.Optional(
                t.UnionEnum(['1', '2', '3', '4', '5', '6', '7'], {
                  description:
                    'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
                  default: '1',
                }),
              ),
            },
            {
              description:
                'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
            },
          ),
        ),
        settings: t.Optional(
          t.Object(
            {
              allow_multiple_devices: t.Optional(
                t.Boolean({
                  description:
                    'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                }),
              ),
              alternative_hosts: t.Optional(
                t.String({
                  description:
                    "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
                }),
              ),
              alternative_hosts_email_notification: t.Optional(
                t.Boolean({
                  description:
                    'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
                  default: true,
                }),
              ),
              approval_type: t.Optional(
                t.UnionEnum([0, 1, 2], {
                  description:
                    'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                  default: 2,
                }),
              ),
              approved_or_denied_countries_or_regions: t.Optional(
                t.Object(
                  {
                    approved_list: t.Optional(
                      t.Array(t.String(), {
                        description:
                          'List of countries/regions from where participants can join this meeting. ',
                      }),
                    ),
                    denied_list: t.Optional(
                      t.Array(t.String(), {
                        description:
                          'List of countries/regions from where participants can not join this meeting. ',
                      }),
                    ),
                    enable: t.Optional(
                      t.Boolean({
                        description:
                          '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                      }),
                    ),
                    method: t.Optional(
                      t.UnionEnum(['approve', 'deny'], {
                        description:
                          'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                        default: undefined,
                      }),
                    ),
                  },
                  {
                    description:
                      'Approve or block users from specific regions/countries from joining this meeting. \n',
                  },
                ),
              ),
              audio: t.Optional(
                t.UnionEnum(['both', 'telephony', 'voip'], {
                  description:
                    'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
                  default: 'both',
                }),
              ),
              authentication_domains: t.Optional(
                t.String({
                  description:
                    'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
                }),
              ),
              authentication_exception: t.Optional(
                t.Array(
                  t.Object({
                    email: t.Optional(
                      t.String({
                        format: 'email',
                        description: 'Email address of the participant.',
                      }),
                    ),
                    name: t.Optional(t.String({ description: 'Name of the participant.' })),
                  }),
                  {
                    description:
                      'The participants added here will receive unique meeting invite links and bypass authentication.',
                  },
                ),
              ),
              authentication_name: t.Optional(
                t.String({
                  description:
                    'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                }),
              ),
              authentication_option: t.Optional(
                t.String({ description: 'Meeting authentication option id.' }),
              ),
              auto_recording: t.Optional(
                t.UnionEnum(['local', 'cloud', 'none'], {
                  description:
                    'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                  default: 'none',
                }),
              ),
              breakout_room: t.Optional(
                t.Object(
                  {
                    enable: t.Optional(
                      t.Boolean({
                        description:
                          'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                      }),
                    ),
                    rooms: t.Optional(
                      t.Array(
                        t.Object({
                          name: t.Optional(t.String({ description: 'Name of the breakout room.' })),
                          participants: t.Optional(
                            t.Array(t.String(), {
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
              close_registration: t.Optional(
                t.Boolean({ description: 'Close registration after event date', default: false }),
              ),
              cn_meeting: t.Optional(
                t.Boolean({ description: 'Host meeting in China.', default: false }),
              ),
              contact_email: t.Optional(
                t.String({ description: 'Contact email for registration' }),
              ),
              contact_name: t.Optional(t.String({ description: 'Contact name for registration' })),
              custom_keys: t.Optional(
                t.Array(
                  t.Object({
                    key: t.Optional(
                      t.String({
                        maxLength: 64,
                        description: 'Custom key associated with the user.',
                      }),
                    ),
                    value: t.Optional(
                      t.String({
                        maxLength: 256,
                        description: 'Value of the custom key associated with the user.',
                      }),
                    ),
                  }),
                  { maxItems: 10, description: 'Custom keys and values assigned to the meeting.' },
                ),
              ),
              encryption_type: t.Optional(
                t.UnionEnum(['enhanced_encryption', 'e2ee'], {
                  description:
                    'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                  default: undefined,
                }),
              ),
              enforce_login: t.Optional(
                t.Boolean({
                  description:
                    'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                }),
              ),
              enforce_login_domains: t.Optional(
                t.String({
                  description:
                    'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                }),
              ),
              global_dial_in_countries: t.Optional(
                t.Array(t.String(), { description: 'List of global dial-in countries' }),
              ),
              global_dial_in_numbers: t.Optional(
                t.Array(
                  t.Object({
                    city: t.Optional(
                      t.String({
                        description: 'City of the number, if any. For example, Chicago.',
                      }),
                    ),
                    country: t.Optional(
                      t.String({ description: 'Country code. For example, BR.' }),
                    ),
                    country_name: t.Optional(
                      t.String({ description: 'Full name of country. For example, Brazil.' }),
                    ),
                    number: t.Optional(
                      t.String({ description: 'Phone number. For example, +1 2332357613.' }),
                    ),
                    type: t.Optional(
                      t.UnionEnum(['toll', 'tollfree'], {
                        description: 'Type of number. ',
                        default: undefined,
                      }),
                    ),
                  }),
                  { description: 'Global Dial-in Countries/Regions' },
                ),
              ),
              host_video: t.Optional(
                t.Boolean({ description: 'Start video when the host joins the meeting.' }),
              ),
              in_meeting: t.Optional(
                t.Boolean({ description: 'Host meeting in India.', default: false }),
              ),
              jbh_time: t.Optional(
                t.UnionEnum([0, 5, 10], {
                  description:
                    'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
                  default: undefined,
                }),
              ),
              join_before_host: t.Optional(
                t.Boolean({
                  description:
                    'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
                  default: false,
                }),
              ),
              language_interpretation: t.Optional(
                t.Object({
                  enable: t.Optional(t.Boolean()),
                  interpreters: t.Optional(
                    t.Array(
                      t.Object({
                        email: t.Optional(
                          t.String({
                            format: 'email',
                            description: 'Email address of the interpreter.',
                          }),
                        ),
                        languages: t.Optional(
                          t.String({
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
              meeting_authentication: t.Optional(
                t.Boolean({ description: '`true`- Only authenticated users can join meetings.' }),
              ),
              mute_upon_entry: t.Optional(
                t.Boolean({ description: 'Mute participants upon entry.', default: false }),
              ),
              participant_video: t.Optional(
                t.Boolean({ description: 'Start video when participants join the meeting.' }),
              ),
              registrants_confirmation_email: t.Optional(
                t.Boolean({
                  description:
                    'Send confirmation email to registrants upon successful registration.',
                }),
              ),
              registrants_email_notification: t.Optional(
                t.Boolean({
                  description:
                    'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                }),
              ),
              registration_type: t.Optional(
                t.UnionEnum([1, 2, 3], {
                  description:
                    'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
                  default: 1,
                }),
              ),
              show_share_button: t.Optional(
                t.Boolean({
                  description:
                    'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                }),
              ),
              use_pmi: t.Optional(
                t.Boolean({
                  description:
                    'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
                  default: false,
                }),
              ),
              waiting_room: t.Optional(
                t.Boolean({ description: 'Enable waiting room', default: false }),
              ),
              watermark: t.Optional(
                t.Boolean({
                  description: 'Add watermark when viewing a shared screen.',
                  default: false,
                }),
              ),
            },
            { description: 'Meeting settings.' },
          ),
        ),
        start_time: t.Optional(
          t.Date({
            description:
              'Meeting start time in GMT/UTC. Start time will not be returned if the meeting is an **instant** meeting. \n',
          }),
        ),
        start_url: t.Optional(
          t.String({
            description:
              '<br><aside>The <code>start_url</code> of a Meeting is a URL using which a host or an alternative host can start the Meeting. \n\nThe expiration time for the <code>start_url</code> field listed in the response of [Create a Meeting API](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meetingcreate) is two hours for all regular users. \n\t\nFor users created using the <code>custCreate</code> option via the [Create Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usercreate) API, the expiration time of the <code>start_url</code> field is 90 days.\n\t\nFor security reasons, to retrieve the updated value for the <code>start_url</code> field programmatically (after the expiry time), you must call the [Retrieve a Meeting API](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meeting) and refer to the value of the <code>start_url</code> field in the response.</aside><br>This URL should only be used by the host of the meeting and **should not be shared with anyone other than the host** of the meeting as anyone with this URL will be able to login to the Zoom Client as the host of the meeting.',
          }),
        ),
        status: t.Optional(
          t.UnionEnum(['waiting', 'started'], {
            description: 'Meeting status',
            default: undefined,
          }),
        ),
        timezone: t.Optional(
          t.String({ description: 'Timezone to format the meeting start time on the .' }),
        ),
        topic: t.Optional(t.String({ description: 'Meeting topic.' })),
        tracking_fields: t.Optional(
          t.Array(
            t.Object({
              field: t.Optional(t.String({ description: 'Label of the tracking field.' })),
              value: t.Optional(t.String({ description: 'Value for the field.' })),
              visible: t.Optional(
                t.Boolean({
                  description:
                    'Indicates whether the [tracking field](https://support.zoom.us/hc/en-us/articles/115000293426-Scheduling-Tracking-Fields) is visible in the meeting scheduling options in the Zoom Web Portal or not.\n\n`true`: Tracking field is visible. <br>\n\n`false`: Tracking field is not visible to the users when they look at the meeting details in the Zoom Web Portal but the field was used while scheduling this meeting via API. An invisible tracking field can be used by users while scheduling meetings via API only. ',
                }),
              ),
            }),
            { description: 'Tracking fields' },
          ),
        ),
        type: t.Optional(
          t.UnionEnum([1, 2, 3, 8], {
            description:
              'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`4` - PMI Meeting<br>\n`8` - Recurring meeting with a fixed time.',
            default: 2,
          }),
        ),
      },
      { description: 'Meeting object.' },
    ),
  ]),
  meetingDeleteParams: t.Object({
    meetingId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  meetingDeleteQuery: t.Object({
    occurrence_id: t.Optional(t.String()),
    schedule_for_reminder: t.Optional(t.Boolean()),
    cancel_meeting_reminder: t.Optional(t.String()),
  }),
  meetingUpdateParams: t.Object({
    meetingId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  meetingUpdateQuery: t.Object({ occurrence_id: t.Optional(t.String()) }),
  meetingUpdateBody: t.Intersect([
    t.Object({
      schedule_for: t.Optional(
        t.String({
          description: 'Email or userId if you want to schedule meeting for another user.',
        }),
      ),
    }),
    t.Object(
      {
        agenda: t.Optional(t.String({ maxLength: 2000, description: 'Meeting description.' })),
        duration: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Meeting duration (minutes). Used for scheduled meetings only.',
          }),
        ),
        password: t.Optional(
          t.String({
            maxLength: 10,
            description:
              'Meeting passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
          }),
        ),
        recurrence: t.Optional(
          t.Object(
            {
              end_date_time: t.Optional(
                t.Date({
                  description:
                    'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                }),
              ),
              end_times: t.Optional(
                t.Integer({
                  maximum: 365,
                  description:
                    'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
                  default: 1,
                }),
              ),
              monthly_day: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                  default: 1,
                }),
              ),
              monthly_week: t.Optional(
                t.UnionEnum([-1, 1, 2, 3, 4], {
                  description:
                    "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                  default: undefined,
                }),
              ),
              monthly_week_day: t.Optional(
                t.UnionEnum([1, 2, 3, 4, 5, 6, 7], {
                  description:
                    "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                  default: undefined,
                }),
              ),
              repeat_interval: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
                }),
              ),
              type: t.UnionEnum([1, 2, 3], {
                description:
                  'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
                default: undefined,
              }),
              weekly_days: t.Optional(
                t.UnionEnum(['1', '2', '3', '4', '5', '6', '7'], {
                  description:
                    'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
                  default: '1',
                }),
              ),
            },
            {
              description:
                'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
            },
          ),
        ),
        settings: t.Optional(
          t.Intersect([
            t.Object(
              {
                allow_multiple_devices: t.Optional(
                  t.Boolean({
                    description:
                      'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                  }),
                ),
                alternative_hosts: t.Optional(
                  t.String({
                    description:
                      "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
                  }),
                ),
                alternative_hosts_email_notification: t.Optional(
                  t.Boolean({
                    description:
                      'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
                    default: true,
                  }),
                ),
                approval_type: t.Optional(
                  t.UnionEnum([0, 1, 2], {
                    description:
                      'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                    default: 2,
                  }),
                ),
                approved_or_denied_countries_or_regions: t.Optional(
                  t.Object(
                    {
                      approved_list: t.Optional(
                        t.Array(t.String(), {
                          description:
                            'List of countries/regions from where participants can join this meeting. ',
                        }),
                      ),
                      denied_list: t.Optional(
                        t.Array(t.String(), {
                          description:
                            'List of countries/regions from where participants can not join this meeting. ',
                        }),
                      ),
                      enable: t.Optional(
                        t.Boolean({
                          description:
                            '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                        }),
                      ),
                      method: t.Optional(
                        t.UnionEnum(['approve', 'deny'], {
                          description:
                            'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                          default: undefined,
                        }),
                      ),
                    },
                    {
                      description:
                        'Approve or block users from specific regions/countries from joining this meeting. \n',
                    },
                  ),
                ),
                audio: t.Optional(
                  t.UnionEnum(['both', 'telephony', 'voip'], {
                    description:
                      'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
                    default: 'both',
                  }),
                ),
                authentication_domains: t.Optional(
                  t.String({
                    description:
                      'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
                  }),
                ),
                authentication_exception: t.Optional(
                  t.Array(
                    t.Object({
                      email: t.Optional(
                        t.String({
                          format: 'email',
                          description: 'Email address of the participant.',
                        }),
                      ),
                      name: t.Optional(t.String({ description: 'Name of the participant.' })),
                    }),
                    {
                      description:
                        'The participants added here will receive unique meeting invite links and bypass authentication.',
                    },
                  ),
                ),
                authentication_name: t.Optional(
                  t.String({
                    description:
                      'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                  }),
                ),
                authentication_option: t.Optional(
                  t.String({ description: 'Meeting authentication option id.' }),
                ),
                auto_recording: t.Optional(
                  t.UnionEnum(['local', 'cloud', 'none'], {
                    description:
                      'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                    default: 'none',
                  }),
                ),
                breakout_room: t.Optional(
                  t.Object(
                    {
                      enable: t.Optional(
                        t.Boolean({
                          description:
                            'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                        }),
                      ),
                      rooms: t.Optional(
                        t.Array(
                          t.Object({
                            name: t.Optional(
                              t.String({ description: 'Name of the breakout room.' }),
                            ),
                            participants: t.Optional(
                              t.Array(t.String(), {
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
                close_registration: t.Optional(
                  t.Boolean({ description: 'Close registration after event date', default: false }),
                ),
                cn_meeting: t.Optional(
                  t.Boolean({ description: 'Host meeting in China.', default: false }),
                ),
                contact_email: t.Optional(
                  t.String({ description: 'Contact email for registration' }),
                ),
                contact_name: t.Optional(
                  t.String({ description: 'Contact name for registration' }),
                ),
                custom_keys: t.Optional(
                  t.Array(
                    t.Object({
                      key: t.Optional(
                        t.String({
                          maxLength: 64,
                          description: 'Custom key associated with the user.',
                        }),
                      ),
                      value: t.Optional(
                        t.String({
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
                encryption_type: t.Optional(
                  t.UnionEnum(['enhanced_encryption', 'e2ee'], {
                    description:
                      'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                    default: undefined,
                  }),
                ),
                enforce_login: t.Optional(
                  t.Boolean({
                    description:
                      'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                  }),
                ),
                enforce_login_domains: t.Optional(
                  t.String({
                    description:
                      'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                  }),
                ),
                global_dial_in_countries: t.Optional(
                  t.Array(t.String(), { description: 'List of global dial-in countries' }),
                ),
                global_dial_in_numbers: t.Optional(
                  t.Array(
                    t.Object({
                      city: t.Optional(
                        t.String({
                          description: 'City of the number, if any. For example, Chicago.',
                        }),
                      ),
                      country: t.Optional(
                        t.String({ description: 'Country code. For example, BR.' }),
                      ),
                      country_name: t.Optional(
                        t.String({ description: 'Full name of country. For example, Brazil.' }),
                      ),
                      number: t.Optional(
                        t.String({ description: 'Phone number. For example, +1 2332357613.' }),
                      ),
                      type: t.Optional(
                        t.UnionEnum(['toll', 'tollfree'], {
                          description: 'Type of number. ',
                          default: undefined,
                        }),
                      ),
                    }),
                    { description: 'Global Dial-in Countries/Regions' },
                  ),
                ),
                host_video: t.Optional(
                  t.Boolean({ description: 'Start video when the host joins the meeting.' }),
                ),
                in_meeting: t.Optional(
                  t.Boolean({ description: 'Host meeting in India.', default: false }),
                ),
                jbh_time: t.Optional(
                  t.UnionEnum([0, 5, 10], {
                    description:
                      'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
                    default: undefined,
                  }),
                ),
                join_before_host: t.Optional(
                  t.Boolean({
                    description:
                      'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
                    default: false,
                  }),
                ),
                language_interpretation: t.Optional(
                  t.Object({
                    enable: t.Optional(t.Boolean()),
                    interpreters: t.Optional(
                      t.Array(
                        t.Object({
                          email: t.Optional(
                            t.String({
                              format: 'email',
                              description: 'Email address of the interpreter.',
                            }),
                          ),
                          languages: t.Optional(
                            t.String({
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
                meeting_authentication: t.Optional(
                  t.Boolean({ description: '`true`- Only authenticated users can join meetings.' }),
                ),
                mute_upon_entry: t.Optional(
                  t.Boolean({ description: 'Mute participants upon entry.', default: false }),
                ),
                participant_video: t.Optional(
                  t.Boolean({ description: 'Start video when participants join the meeting.' }),
                ),
                registrants_confirmation_email: t.Optional(
                  t.Boolean({
                    description:
                      'Send confirmation email to registrants upon successful registration.',
                  }),
                ),
                registrants_email_notification: t.Optional(
                  t.Boolean({
                    description:
                      'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                  }),
                ),
                registration_type: t.Optional(
                  t.UnionEnum([1, 2, 3], {
                    description:
                      'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
                    default: 1,
                  }),
                ),
                show_share_button: t.Optional(
                  t.Boolean({
                    description:
                      'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                  }),
                ),
                use_pmi: t.Optional(
                  t.Boolean({
                    description:
                      'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
                    default: false,
                  }),
                ),
                waiting_room: t.Optional(
                  t.Boolean({ description: 'Enable waiting room', default: false }),
                ),
                watermark: t.Optional(
                  t.Boolean({
                    description: 'Add watermark when viewing a shared screen.',
                    default: false,
                  }),
                ),
              },
              { description: 'Meeting settings.' },
            ),
            t.Object({
              registrants_confirmation_email: t.Optional(
                t.Boolean({ description: 'Send confirmation Email to Registrants' }),
              ),
            }),
          ]),
        ),
        start_time: t.Optional(
          t.Date({
            description:
              "Meeting start time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss'Z'\", always use GMT time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss\", you should use local time and  specify the time zone. Only used for scheduled meetings and recurring meetings with a fixed time.",
          }),
        ),
        template_id: t.Optional(
          t.String({
            description:
              'Unique identifier of the meeting template. \n\nUse this field if you would like to [schedule the meeting from a meeting template](https://support.zoom.us/hc/en-us/articles/360036559151-Meeting-templates#h_86f06cff-0852-4998-81c5-c83663c176fb). You can retrieve the value of this field by calling the [List meeting templates]() API.',
          }),
        ),
        timezone: t.Optional(
          t.String({
            description:
              'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
          }),
        ),
        topic: t.Optional(t.String({ description: 'Meeting topic.' })),
        tracking_fields: t.Optional(
          t.Array(
            t.Object({
              field: t.Optional(t.String({ description: 'Tracking fields type' })),
              value: t.Optional(t.String({ description: 'Tracking fields value' })),
            }),
            { description: 'Tracking fields' },
          ),
        ),
        type: t.Optional(
          t.UnionEnum([1, 2, 3, 8], {
            description:
              'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with a fixed time.',
            default: 2,
          }),
        ),
      },
      { description: 'Base object for sessions.' },
    ),
  ]),
  createBatchPollsParams: t.Object({ meetingId: t.String() }),
  createBatchPollsBody: t.Object({
    questions: t.Optional(
      t.Array(
        t.Object({
          answers: t.Optional(
            t.Array(t.String(), { description: 'Possible answers for the question.' }),
          ),
          name: t.Optional(t.String({ description: 'Name of the question.' })),
          type: t.Optional(
            t.UnionEnum(['single', 'multiple'], {
              description:
                'Question type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
              default: undefined,
            }),
          ),
        }),
      ),
    ),
    title: t.Optional(t.String({ description: 'Meeting Poll Title.' })),
  }),
  createBatchPollsResponse201: t.Object({
    polls: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String({ description: 'Meeting Poll ID' })),
          questions: t.Optional(
            t.Array(
              t.Object({
                answers: t.Optional(t.Array(t.String(), { description: 'Answers to questons' })),
                name: t.Optional(t.String({ description: 'Name of question.' })),
                type: t.Optional(
                  t.UnionEnum(['single', 'multiple'], {
                    description: 'Poll question and answer type.',
                    default: undefined,
                  }),
                ),
              }),
            ),
          ),
          status: t.Optional(
            t.UnionEnum(['notstart', 'started', 'ended', 'sharing'], {
              description:
                'Status of the Meeting Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
              default: undefined,
            }),
          ),
          title: t.Optional(t.String({ description: 'Title for the Poll' })),
        }),
      ),
    ),
  }),
  meetingInvitationParams: t.Object({
    meetingId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  meetingInvitationResponse200: t.Object(
    { invitation: t.Optional(t.String({ description: 'Meeting invitation.' })) },
    { title: 'Meeting Invitation', description: 'Meeting invitation details.' },
  ),
  getLiveStreamDetailsParams: t.Object({ meetingId: t.String() }),
  getLiveStreamDetailsResponse200: t.Object({
    page_url: t.Optional(
      t.String({
        description:
          'Live streaming page URL. This is the URL using which anyone can view the live stream of the meeting.',
      }),
    ),
    stream_key: t.Optional(t.String({ description: 'Stream Key.' })),
    stream_url: t.Optional(t.String({ description: 'Stream URL.' })),
  }),
  meetingLiveStreamUpdateParams: t.Object({
    meetingId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  meetingLiveStreamUpdateBody: t.Object(
    {
      page_url: t.Optional(
        t.String({ format: 'uri', maxLength: 1024, description: 'The livestream page URL.' }),
      ),
      stream_key: t.String({ maxLength: 512, description: 'Stream name and key.' }),
      stream_url: t.String({ maxLength: 1024, description: 'Streaming URL.' }),
    },
    { description: 'Meeting live stream.' },
  ),
  meetingLiveStreamStatusUpdateParams: t.Object({
    meetingId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  meetingLiveStreamStatusUpdateBody: t.Object(
    {
      action: t.Optional(
        t.UnionEnum(['start', 'stop'], {
          description:
            'Update the status of a livestream.\n\nThe value can be one of the following:<br>\n`start`: Start a live stream. <br>\n`stop`: Stop an ongoing live stream.',
          default: undefined,
        }),
      ),
      settings: t.Optional(
        t.Object(
          {
            active_speaker_name: t.Optional(
              t.Boolean({
                description: 'Display the name of the active speaker during a live stream.',
              }),
            ),
            display_name: t.Optional(
              t.String({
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
  meetingPollsParams: t.Object({
    meetingId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  meetingPollsResponse200: t.Object({
    polls: t.Optional(
      t.Array(
        t.Intersect([
          t.Object({
            id: t.Optional(t.String({ description: 'ID of Poll' })),
            status: t.Optional(
              t.UnionEnum(['notstart', 'started', 'ended', 'sharing'], {
                description:
                  'Status of Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
                default: undefined,
              }),
            ),
          }),
          t.Object(
            {
              questions: t.Optional(
                t.Array(
                  t.Object({
                    answers: t.Optional(
                      t.Array(t.String(), { description: 'Answers to the questions' }),
                    ),
                    name: t.Optional(
                      t.String({ description: 'Question to be asked to the attendees.' }),
                    ),
                    type: t.Optional(
                      t.UnionEnum(['single', 'multiple'], {
                        description:
                          'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                        default: undefined,
                      }),
                    ),
                  }),
                  { description: 'Array of Polls' },
                ),
              ),
              title: t.Optional(t.String({ description: 'Title for the poll.' })),
            },
            { title: 'Poll', description: 'Poll' },
          ),
        ]),
        { description: 'Array of Polls' },
      ),
    ),
    total_records: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of all records available across pages',
      }),
    ),
  }),
  meetingPollCreateParams: t.Object({
    meetingId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  meetingPollCreateBody: t.Object(
    {
      questions: t.Optional(
        t.Array(
          t.Object({
            answers: t.Optional(t.Array(t.String(), { description: 'Answers to the questions' })),
            name: t.Optional(t.String({ description: 'Question to be asked to the attendees.' })),
            type: t.Optional(
              t.UnionEnum(['single', 'multiple'], {
                description:
                  'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                default: undefined,
              }),
            ),
          }),
          { description: 'Array of Polls' },
        ),
      ),
      title: t.Optional(t.String({ description: 'Title for the poll.' })),
    },
    { title: 'Poll', description: 'Poll' },
  ),
  meetingPollCreateResponse201: t.Intersect([
    t.Object({
      id: t.Optional(t.String({ description: 'Meeting Poll ID' })),
      status: t.Optional(
        t.UnionEnum(['notstart', 'started', 'ended', 'sharing'], {
          description:
            'Status of the Meeting Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
          default: undefined,
        }),
      ),
    }),
    t.Object(
      {
        questions: t.Optional(
          t.Array(
            t.Object({
              answers: t.Optional(t.Array(t.String(), { description: 'Answers to the questions' })),
              name: t.Optional(t.String({ description: 'Question to be asked to the attendees.' })),
              type: t.Optional(
                t.UnionEnum(['single', 'multiple'], {
                  description:
                    'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                  default: undefined,
                }),
              ),
            }),
            { description: 'Array of Polls' },
          ),
        ),
        title: t.Optional(t.String({ description: 'Title for the poll.' })),
      },
      { title: 'Poll', description: 'Poll' },
    ),
  ]),
  meetingPollGetParams: t.Object({
    meetingId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    pollId: t.String(),
  }),
  meetingPollGetResponse200: t.Intersect([
    t.Object({
      id: t.Optional(t.String({ description: 'Meeting Poll ID' })),
      status: t.Optional(
        t.UnionEnum(['notstart', 'started', 'ended', 'sharing'], {
          description:
            'Status of the Meeting Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
          default: undefined,
        }),
      ),
    }),
    t.Object(
      {
        questions: t.Optional(
          t.Array(
            t.Object({
              answers: t.Optional(t.Array(t.String(), { description: 'Answers to the questions' })),
              name: t.Optional(t.String({ description: 'Question to be asked to the attendees.' })),
              type: t.Optional(
                t.UnionEnum(['single', 'multiple'], {
                  description:
                    'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                  default: undefined,
                }),
              ),
            }),
            { description: 'Array of Polls' },
          ),
        ),
        title: t.Optional(t.String({ description: 'Title for the poll.' })),
      },
      { title: 'Poll', description: 'Poll' },
    ),
  ]),
  meetingPollUpdateParams: t.Object({
    meetingId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    pollId: t.String(),
  }),
  meetingPollUpdateBody: t.Object(
    {
      questions: t.Optional(
        t.Array(
          t.Object({
            answers: t.Optional(t.Array(t.String(), { description: 'Answers to the questions' })),
            name: t.Optional(t.String({ description: 'Question to be asked to the attendees.' })),
            type: t.Optional(
              t.UnionEnum(['single', 'multiple'], {
                description:
                  'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                default: undefined,
              }),
            ),
          }),
          { description: 'Array of Polls' },
        ),
      ),
      title: t.Optional(t.String({ description: 'Title for the poll.' })),
    },
    { title: 'Poll', description: 'Poll' },
  ),
  meetingPollDeleteParams: t.Object({
    meetingId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    pollId: t.String(),
  }),
  recordingGetParams: t.Object({ meetingId: t.String() }),
  recordingGetQuery: t.Object({
    include_fields: t.Optional(t.String()),
    ttl: t.Optional(t.Integer({ minimum: 0, maximum: 604800 })),
  }),
  recordingGetResponse200: t.Intersect([
    t.Intersect(
      [
        t.Object({
          account_id: t.Optional(
            t.String({ description: 'Unique Identifier of the user account.' }),
          ),
          duration: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Meeting duration.' }),
          ),
          host_id: t.Optional(t.String({ description: 'ID of the user set as host of meeting.' })),
          id: t.Optional(
            t.String({ description: 'Meeting ID - also known as the meeting number.' }),
          ),
          recording_count: t.Optional(
            t.String({
              description: 'Number of recording files returned in the response of this API call.',
            }),
          ),
          start_time: t.Optional(t.Date({ description: 'The time at which the meeting started.' })),
          topic: t.Optional(t.String({ description: 'Meeting topic.' })),
          total_size: t.Optional(t.String({ description: 'Total size of the recording.' })),
          type: t.Optional(
            t.String({
              description:
                'Type of the meeting that was recorded.\n\nMeeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
            }),
          ),
          uuid: t.Optional(
            t.String({
              description:
                'Unique Meeting Identifier. Each instance of the meeting will have its own UUID.',
            }),
          ),
        }),
        t.Object({
          recording_files: t.Optional(
            t.Array(
              t.Object(
                {
                  deleted_time: t.Optional(
                    t.String({
                      description:
                        'The time at which recording was deleted. Returned in the response only for trash query.',
                    }),
                  ),
                  download_url: t.Optional(
                    t.String({
                      description:
                        "The URL using which the recording file can be downloaded. **To access a private or password protected cloud recording of a user in your account, you can use a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the `access_token` query parameter and include this query parameter at the end of the URL as shown in the example.**  \n<br>\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ JWT Token }}`\n\n**Similarly, if the user has installed your OAuth app that contains recording scope(s), you can also use the user's [OAuth access token](https://marketplace.zoom.us/docs/guides/auth/oauth) to download the Cloud Recording.**<br>\n\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ OAuth Access Token }}`\n\n",
                    }),
                  ),
                  file_size: t.Optional(t.Number({ description: 'The recording file size.' })),
                  file_type: t.Optional(
                    t.String({
                      description:
                        'The recording file type. The value of this field could be one of the following:<br>\n`MP4`: Video file of the recording.<br>`M4A` Audio-only file of the recording.<br>`TIMELINE`: Timestamp file of the recording in JSON file format. To get a timeline file, the "Add a timestamp to the recording" setting must be enabled in the [recording settings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-recording#h_3f14c3a4-d16b-4a3c-bbe5-ef7d24500048). The time will display in the host\'s timezone, set on their Zoom profile.\n<br> `TRANSCRIPT`: Transcription file of the recording in VTT format.<br> `CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>`CC`: File containing closed captions of the recording in VTT file format.<br>`CSV`: File containing polling data in csv format.\n\n<br>\n\nA recording file object with file type of either `CC` or `TIMELINE` **does not have** the following properties:<br>\n\t`id`, `status`, `file_size`, `recording_type`, and `play_url`.',
                    }),
                  ),
                  id: t.Optional(
                    t.String({
                      description:
                        'The recording file ID. Included in the response of general query.',
                    }),
                  ),
                  meeting_id: t.Optional(t.String({ description: 'The meeting ID. ' })),
                  play_url: t.Optional(
                    t.String({
                      description: 'The URL using which a recording file can be played.',
                    }),
                  ),
                  recording_end: t.Optional(
                    t.String({ description: 'The recording end time. Response in general query.' }),
                  ),
                  recording_start: t.Optional(
                    t.String({ description: 'The recording start time.' }),
                  ),
                  recording_type: t.Optional(
                    t.String({
                      description:
                        'The recording type. The value of this field can be one of the following:<br>`shared_screen_with_speaker_view(CC)`<br>`shared_screen_with_speaker_view`<br>`shared_screen_with_gallery_view`<br>`speaker_view`<br>`gallery_view`<br>`shared_screen`<br>`audio_only`<br>`audio_transcript`<br>`chat_file`<br>`active_speaker`<br>`poll`',
                    }),
                  ),
                  status: t.Optional(
                    t.Literal('completed', { description: 'The recording status.' }),
                  ),
                },
                { description: 'Recording file object.' },
              ),
              { title: 'Recording file List', description: 'List of recording file.' },
            ),
          ),
        }),
      ],
      { description: 'The recording meeting object.' },
    ),
    t.Object({
      download_access_token: t.Optional(
        t.String({
          description:
            'JWT token for downloading the meeting recording.\n This is only returned if the `include_fields` query parameter contains `download_access_token`.',
        }),
      ),
    }),
  ]),
  recordingDeleteParams: t.Object({ meetingId: t.String() }),
  recordingDeleteQuery: t.Object({
    action: t.Optional(t.UnionEnum(['trash', 'delete'], { default: 'trash' })),
  }),
  meetingRecordingRegistrantsParams: t.Object({
    meetingId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  meetingRecordingRegistrantsQuery: t.Object({
    status: t.Optional(t.UnionEnum(['pending', 'approved', 'denied'], { default: 'approved' })),
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    page_number: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    next_page_token: t.Optional(t.String()),
  }),
  meetingRecordingRegistrantsResponse200: t.Intersect(
    [
      t.Object(
        {
          next_page_token: t.Optional(
            t.String({
              description:
                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
            }),
          ),
          page_count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The number of pages returned for the request made.',
            }),
          ),
          page_number: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
              default: 1,
            }),
          ),
          page_size: t.Optional(
            t.Integer({
              maximum: 300,
              description: 'The number of records returned with a single API call.',
              default: 30,
            }),
          ),
          total_records: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The total number of all the records available across pages.',
            }),
          ),
        },
        { description: 'Pagination Object.' },
      ),
      t.Object({
        registrants: t.Optional(
          t.Array(
            t.Intersect([
              t.Object({ id: t.Optional(t.String()) }),
              t.Object(
                {
                  address: t.Optional(t.String({ description: "Registrant's address." })),
                  city: t.Optional(t.String({ description: "Registrant's city." })),
                  comments: t.Optional(
                    t.String({
                      description:
                        'A field that allows registrants to provide any questions or comments that they might have.',
                    }),
                  ),
                  country: t.Optional(
                    t.String({
                      description:
                        "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                    }),
                  ),
                  custom_questions: t.Optional(
                    t.Array(
                      t.Object(
                        { title: t.Optional(t.String()), value: t.Optional(t.String()) },
                        { description: 'Custom Question.' },
                      ),
                      { description: 'Custom questions.' },
                    ),
                  ),
                  email: t.String({
                    maxLength: 128,
                    description: 'A valid email address of the registrant.',
                  }),
                  first_name: t.String({ maxLength: 64, description: "Registrant's first name." }),
                  industry: t.Optional(t.String({ description: "Registrant's Industry." })),
                  job_title: t.Optional(t.String({ description: "Registrant's job title." })),
                  last_name: t.Optional(
                    t.String({ maxLength: 64, description: "Registrant's last name." }),
                  ),
                  no_of_employees: t.Optional(
                    t.String({
                      description:
                        'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                    }),
                  ),
                  org: t.Optional(t.String({ description: "Registrant's Organization." })),
                  phone: t.Optional(t.String({ description: "Registrant's Phone number." })),
                  purchasing_time_frame: t.Optional(
                    t.String({
                      description:
                        'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                    }),
                  ),
                  role_in_purchase_process: t.Optional(
                    t.String({
                      description:
                        'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                    }),
                  ),
                  state: t.Optional(t.String({ description: "Registrant's State/Province." })),
                  zip: t.Optional(t.String({ description: "Registrant's Zip/Postal Code." })),
                },
                { description: 'Registrant base object.' },
              ),
            ]),
            { description: 'List of Registrant objects' },
          ),
        ),
      }),
    ],
    { title: 'Recording Registration List', description: 'List of Recording Registration' },
  ),
  meetingRecordingRegistrantCreateParams: t.Object({
    meetingId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  meetingRecordingRegistrantCreateBody: t.Object(
    {
      address: t.Optional(t.String({ description: "Registrant's address." })),
      city: t.Optional(t.String({ description: "Registrant's city." })),
      comments: t.Optional(
        t.String({
          description:
            'A field that allows registrants to provide any questions or comments that they might have.',
        }),
      ),
      country: t.Optional(
        t.String({
          description:
            "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
        }),
      ),
      custom_questions: t.Optional(
        t.Array(
          t.Object(
            { title: t.Optional(t.String()), value: t.Optional(t.String()) },
            { description: 'Custom Question.' },
          ),
          { description: 'Custom questions.' },
        ),
      ),
      email: t.String({ maxLength: 128, description: 'A valid email address of the registrant.' }),
      first_name: t.String({ maxLength: 64, description: "Registrant's first name." }),
      industry: t.Optional(t.String({ description: "Registrant's Industry." })),
      job_title: t.Optional(t.String({ description: "Registrant's job title." })),
      last_name: t.Optional(t.String({ maxLength: 64, description: "Registrant's last name." })),
      no_of_employees: t.Optional(
        t.String({
          description:
            'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
        }),
      ),
      org: t.Optional(t.String({ description: "Registrant's Organization." })),
      phone: t.Optional(t.String({ description: "Registrant's Phone number." })),
      purchasing_time_frame: t.Optional(
        t.String({
          description:
            'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
        }),
      ),
      role_in_purchase_process: t.Optional(
        t.String({
          description:
            'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
        }),
      ),
      state: t.Optional(t.String({ description: "Registrant's State/Province." })),
      zip: t.Optional(t.String({ description: "Registrant's Zip/Postal Code." })),
    },
    { description: 'Registrant base object.' },
  ),
  meetingRecordingRegistrantCreateResponse201: t.Object({
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
      }),
    ),
    registrant_id: t.Optional(t.String({ description: 'Registrant ID' })),
    share_url: t.Optional(
      t.String({
        description:
          'Share URL for the on-demand recording. This includes the “tk” token for the registrant. This is similar to the token that Zoom returns in the URL response to join a registered meeting, for example: `url?tk=xxxx`. Except while the meeting registration token can be used to join the meeting, this token can only be used to watch the recording.',
      }),
    ),
    topic: t.Optional(t.String({ description: 'Meeting Topic' })),
  }),
  recordingRegistrantsQuestionsGetParams: t.Object({ meetingId: t.String() }),
  recordingRegistrantsQuestionsGetResponse200: t.Object(
    {
      custom_questions: t.Optional(
        t.Array(
          t.Object({
            answers: t.Optional(
              t.Array(t.String(), {
                description:
                  'Answer choices for the question. Can not be used with Short answer type.',
              }),
            ),
            required: t.Optional(
              t.Boolean({
                description:
                  'State whether registrants are required to answer custom questions or not.',
              }),
            ),
            title: t.Optional(t.String({ description: 'Title of the question.' })),
            type: t.Optional(
              t.UnionEnum(['short', 'single', 'multiple'], {
                description: 'The type of registration question and answers.',
                default: undefined,
              }),
            ),
          }),
          { description: 'Array of Registrant Custom Questions' },
        ),
      ),
      questions: t.Optional(
        t.Array(
          t.Object({
            field_name: t.Optional(
              t.UnionEnum(
                [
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
                ],
                { description: 'Field name.', default: undefined },
              ),
            ),
            required: t.Optional(
              t.Boolean({
                description:
                  'State whether the field is required to be answered by the registrant or not.',
              }),
            ),
          }),
          { description: 'Array of Registrant Questions' },
        ),
      ),
    },
    { title: 'Recording Registrant Questions', description: 'Recording Registrant Questions' },
  ),
  recordingRegistrantQuestionUpdateParams: t.Object({ meetingId: t.String() }),
  recordingRegistrantQuestionUpdateBody: t.Object(
    {
      custom_questions: t.Optional(
        t.Array(
          t.Object({
            answers: t.Optional(
              t.Array(t.String(), {
                description:
                  'Answer choices for the question. Can not be used with Short answer type.',
              }),
            ),
            required: t.Optional(
              t.Boolean({
                description:
                  'State whether registrants are required to answer custom questions or not.',
              }),
            ),
            title: t.Optional(t.String({ description: 'Title of the question.' })),
            type: t.Optional(
              t.UnionEnum(['short', 'single', 'multiple'], {
                description: 'The type of registration question and answers.',
                default: undefined,
              }),
            ),
          }),
          { description: 'Array of Registrant Custom Questions' },
        ),
      ),
      questions: t.Optional(
        t.Array(
          t.Object({
            field_name: t.Optional(
              t.UnionEnum(
                [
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
                ],
                { description: 'Field name.', default: undefined },
              ),
            ),
            required: t.Optional(
              t.Boolean({
                description:
                  'State whether the field is required to be answered by the registrant or not.',
              }),
            ),
          }),
          { description: 'Array of Registrant Questions' },
        ),
      ),
    },
    { title: 'Recording Registrant Questions', description: 'Recording Registrant Questions' },
  ),
  meetingRecordingRegistrantStatusParams: t.Object({
    meetingId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  meetingRecordingRegistrantStatusBody: t.Object(
    {
      action: t.UnionEnum(['approve', 'deny'], { default: undefined }),
      registrants: t.Optional(
        t.Array(t.Object({ id: t.Optional(t.String()) }), { description: 'List of registrants' }),
      ),
    },
    { description: 'Registrant Status' },
  ),
  recordingSettingUpdateParams: t.Object({ meetingId: t.String() }),
  recordingSettingUpdateResponse200: t.Object(
    {
      approval_type: t.Optional(
        t.UnionEnum([0, 1, 2], {
          description:
            'Approval type for the registration.<br>\n`0`- Automatically approve the registration when a user registers.<br>\n`1` - Manually approve or deny the registration of a user.<br>\n`2` - No registration required to view the recording.',
          default: undefined,
        }),
      ),
      authentication_domains: t.Optional(t.String({ description: 'Authentication domains.' })),
      authentication_option: t.Optional(t.String({ description: 'Authentication Options.' })),
      on_demand: t.Optional(
        t.Boolean({
          description: 'Determine whether registration  isrequired to view the recording.',
        }),
      ),
      password: t.Optional(
        t.String({
          minLength: 8,
          maxLength: 10,
          description:
            'Enable password protection for the recording by setting a password. The password must have a minimum of **eight** characters with a mix of numbers, letters and special characters.<br><br>\n**Note:** If the account owner or the admin has set minimum password strength requirements for recordings via Account Settings, the password value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
        }),
      ),
      recording_authentication: t.Optional(
        t.Boolean({ description: 'Only authenticated users can view.' }),
      ),
      send_email_to_host: t.Optional(
        t.Boolean({
          description:
            'Send an email to host when someone registers to view the recording. This applies for On-demand recordings only.',
        }),
      ),
      share_recording: t.Optional(
        t.UnionEnum(['publicly', 'internally', 'none'], {
          description: 'Determine how the meeting recording is shared.',
          default: undefined,
        }),
      ),
      show_social_share_buttons: t.Optional(
        t.Boolean({
          description:
            'Show social share buttons on registration page. This applies for On-demand recordings only.',
        }),
      ),
      topic: t.Optional(t.String({ description: 'Name of the recording.' })),
      viewer_download: t.Optional(
        t.Boolean({
          description: 'Determine whether a viewer can download the recording file or not.',
        }),
      ),
    },
    { title: 'Recording settings' },
  ),
  recordingSettingsUpdateParams: t.Object({ meetingId: t.String() }),
  recordingSettingsUpdateBody: t.Object(
    {
      approval_type: t.Optional(
        t.UnionEnum([0, 1, 2], {
          description:
            'Approval type for the registration.<br>\n`0`- Automatically approve the registration when a user registers.<br>\n`1` - Manually approve or deny the registration of a user.<br>\n`2` - No registration required to view the recording.',
          default: undefined,
        }),
      ),
      authentication_domains: t.Optional(t.String({ description: 'Authentication domains.' })),
      authentication_option: t.Optional(t.String({ description: 'Authentication Options.' })),
      on_demand: t.Optional(
        t.Boolean({
          description: 'Determine whether registration  isrequired to view the recording.',
        }),
      ),
      password: t.Optional(
        t.String({
          minLength: 8,
          maxLength: 10,
          description:
            'Enable password protection for the recording by setting a password. The password must have a minimum of **eight** characters with a mix of numbers, letters and special characters.<br><br>\n**Note:** If the account owner or the admin has set minimum password strength requirements for recordings via Account Settings, the password value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
        }),
      ),
      recording_authentication: t.Optional(
        t.Boolean({ description: 'Only authenticated users can view.' }),
      ),
      send_email_to_host: t.Optional(
        t.Boolean({
          description:
            'Send an email to host when someone registers to view the recording. This applies for On-demand recordings only.',
        }),
      ),
      share_recording: t.Optional(
        t.UnionEnum(['publicly', 'internally', 'none'], {
          description: 'Determine how the meeting recording is shared.',
          default: undefined,
        }),
      ),
      show_social_share_buttons: t.Optional(
        t.Boolean({
          description:
            'Show social share buttons on registration page. This applies for On-demand recordings only.',
        }),
      ),
      topic: t.Optional(t.String({ description: 'Name of the recording.' })),
      viewer_download: t.Optional(
        t.Boolean({
          description: 'Determine whether a viewer can download the recording file or not.',
        }),
      ),
    },
    { title: 'Recording settings' },
  ),
  recordingStatusUpdateParams: t.Object({ meetingId: t.String() }),
  recordingStatusUpdateBody: t.Object({ action: t.Optional(t.Literal('recover')) }),
  recordingDeleteOneParams: t.Object({ meetingId: t.String(), recordingId: t.String() }),
  recordingDeleteOneQuery: t.Object({
    action: t.Optional(t.UnionEnum(['trash', 'delete'], { default: 'trash' })),
  }),
  recordingStatusUpdateOneParams: t.Object({ meetingId: t.String(), recordingId: t.String() }),
  recordingStatusUpdateOneBody: t.Object({ action: t.Optional(t.Literal('recover')) }),
  meetingRegistrantsParams: t.Object({
    meetingId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  meetingRegistrantsQuery: t.Object({
    occurrence_id: t.Optional(t.String()),
    status: t.Optional(t.UnionEnum(['pending', 'approved', 'denied'], { default: 'approved' })),
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    page_number: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    next_page_token: t.Optional(t.String()),
  }),
  meetingRegistrantsResponse200: t.Intersect(
    [
      t.Object(
        {
          next_page_token: t.Optional(
            t.String({
              description:
                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
            }),
          ),
          page_count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The number of pages returned for the request made.',
            }),
          ),
          page_number: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
              default: 1,
            }),
          ),
          page_size: t.Optional(
            t.Integer({
              maximum: 300,
              description: 'The number of records returned with a single API call.',
              default: 30,
            }),
          ),
          total_records: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The total number of all the records available across pages.',
            }),
          ),
        },
        { description: 'Pagination Object.' },
      ),
      t.Object({
        registrants: t.Optional(
          t.Array(
            t.Intersect([
              t.Object({ id: t.Optional(t.String({ description: 'Registrant ID.' })) }),
              t.Object(
                {
                  address: t.Optional(t.String({ description: "Registrant's address." })),
                  city: t.Optional(t.String({ description: "Registrant's city." })),
                  comments: t.Optional(
                    t.String({
                      description:
                        'A field that allows registrants to provide any questions or comments that they might have.',
                    }),
                  ),
                  country: t.Optional(
                    t.String({
                      description:
                        "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                    }),
                  ),
                  custom_questions: t.Optional(
                    t.Array(
                      t.Object(
                        { title: t.Optional(t.String()), value: t.Optional(t.String()) },
                        { description: 'Custom Question.' },
                      ),
                      { description: 'Custom questions.' },
                    ),
                  ),
                  email: t.String({
                    maxLength: 128,
                    description: 'A valid email address of the registrant.',
                  }),
                  first_name: t.String({ maxLength: 64, description: "Registrant's first name." }),
                  industry: t.Optional(t.String({ description: "Registrant's Industry." })),
                  job_title: t.Optional(t.String({ description: "Registrant's job title." })),
                  last_name: t.Optional(
                    t.String({ maxLength: 64, description: "Registrant's last name." }),
                  ),
                  no_of_employees: t.Optional(
                    t.String({
                      description:
                        'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                    }),
                  ),
                  org: t.Optional(t.String({ description: "Registrant's Organization." })),
                  phone: t.Optional(t.String({ description: "Registrant's Phone number." })),
                  purchasing_time_frame: t.Optional(
                    t.String({
                      description:
                        'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                    }),
                  ),
                  role_in_purchase_process: t.Optional(
                    t.String({
                      description:
                        'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                    }),
                  ),
                  state: t.Optional(t.String({ description: "Registrant's State/Province." })),
                  zip: t.Optional(t.String({ description: "Registrant's Zip/Postal Code." })),
                },
                { description: 'Registrant base object.' },
              ),
              t.Object({
                create_time: t.Optional(
                  t.Date({ description: 'The time at which the registrant registered.' }),
                ),
                join_url: t.Optional(
                  t.String({
                    description: 'The URL using which an approved registrant can join the webinar.',
                  }),
                ),
                status: t.Optional(
                  t.String({
                    description:
                      "The status of the registrant's registration. <br> `approved`: User has been successfully approved for the webinar.<br> `pending`:  The registration is still pending.<br> `denied`: User has been denied from joining the webinar.",
                  }),
                ),
              }),
            ]),
            { description: 'List of registrant objects.' },
          ),
        ),
      }),
    ],
    { title: 'Registration List', description: 'List of users.' },
  ),
  meetingRegistrantCreateParams: t.Object({
    meetingId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  meetingRegistrantCreateQuery: t.Object({ occurrence_ids: t.Optional(t.String()) }),
  meetingRegistrantCreateBody: t.Intersect(
    [
      t.Object(
        {
          address: t.Optional(t.String({ description: "Registrant's address." })),
          city: t.Optional(t.String({ description: "Registrant's city." })),
          comments: t.Optional(
            t.String({
              description:
                'A field that allows registrants to provide any questions or comments that they might have.',
            }),
          ),
          country: t.Optional(
            t.String({
              description:
                "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
            }),
          ),
          custom_questions: t.Optional(
            t.Array(
              t.Object(
                { title: t.Optional(t.String()), value: t.Optional(t.String()) },
                { description: 'Custom Question.' },
              ),
              { description: 'Custom questions.' },
            ),
          ),
          email: t.String({
            maxLength: 128,
            description: 'A valid email address of the registrant.',
          }),
          first_name: t.String({ maxLength: 64, description: "Registrant's first name." }),
          industry: t.Optional(t.String({ description: "Registrant's Industry." })),
          job_title: t.Optional(t.String({ description: "Registrant's job title." })),
          last_name: t.Optional(
            t.String({ maxLength: 64, description: "Registrant's last name." }),
          ),
          no_of_employees: t.Optional(
            t.String({
              description:
                'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
            }),
          ),
          org: t.Optional(t.String({ description: "Registrant's Organization." })),
          phone: t.Optional(t.String({ description: "Registrant's Phone number." })),
          purchasing_time_frame: t.Optional(
            t.String({
              description:
                'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
            }),
          ),
          role_in_purchase_process: t.Optional(
            t.String({
              description:
                'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
            }),
          ),
          state: t.Optional(t.String({ description: "Registrant's State/Province." })),
          zip: t.Optional(t.String({ description: "Registrant's Zip/Postal Code." })),
        },
        { description: 'Registrant base object.' },
      ),
      t.Object({
        language: t.Optional(
          t.String({
            description:
              "Registrant's language preference for confirmation  emails. The value can be one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.",
          }),
        ),
      }),
      t.Object({ auto_approve: t.Optional(t.Boolean()) }),
    ],
    { description: ' Registrant.' },
  ),
  meetingRegistrantCreateResponse201: t.Object({
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
      }),
    ),
    join_url: t.Optional(
      t.String({
        description:
          'Unique URL for this registrant to join the meeting. This URL should only be shared with the registrant for whom the API request was made.\nIf the meeting was [created](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meetingcreate) with manual approval type (`approval_type`: 1), the join URL will not be returned in the response.',
      }),
    ),
    registrant_id: t.Optional(t.String({ description: 'Unique identifier of the registrant.' })),
    start_time: t.Optional(t.String({ description: 'The start time for the meeting.' })),
    topic: t.Optional(t.String({ description: 'Topic of the meeting.' })),
  }),
  meetingRegistrantsQuestionsGetParams: t.Object({
    meetingId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  meetingRegistrantsQuestionsGetResponse200: t.Object(
    {
      custom_questions: t.Optional(
        t.Array(
          t.Object({
            answers: t.Optional(
              t.Array(t.String(), {
                description:
                  'Answer choices for the question. Can not be used for `short` question type as this type of question requires registrants to type out the answer.',
              }),
            ),
            required: t.Optional(
              t.Boolean({
                description:
                  'Indicates whether or not the custom question is required to be answered by participants or not.',
              }),
            ),
            title: t.Optional(t.String({ description: 'Title of the custom question.' })),
            type: t.Optional(
              t.UnionEnum(['short', 'single'], {
                description: 'Type of the question being asked.',
                default: undefined,
              }),
            ),
          }),
          { description: 'Array of Registrant Custom Questions' },
        ),
      ),
      questions: t.Optional(
        t.Array(
          t.Object({
            field_name: t.Optional(
              t.UnionEnum(
                [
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
                ],
                { description: 'Field name of the question.', default: undefined },
              ),
            ),
            required: t.Optional(
              t.Boolean({
                description:
                  'Indicates whether or not the displayed fields are required to be filled out by registrants.',
              }),
            ),
          }),
          { description: 'Array of Registrant Questions' },
        ),
      ),
    },
    { title: 'Meeting Registrant Questions', description: 'Meeting Registrant Questions' },
  ),
  meetingRegistrantQuestionUpdateParams: t.Object({
    meetingId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  meetingRegistrantQuestionUpdateBody: t.Object(
    {
      custom_questions: t.Optional(
        t.Array(
          t.Object({
            answers: t.Optional(
              t.Array(t.String(), {
                description:
                  'Answer choices for the question. Can not be used for `short` question type as this type of question requires registrants to type out the answer.',
              }),
            ),
            required: t.Optional(
              t.Boolean({
                description:
                  'Indicates whether or not the custom question is required to be answered by participants or not.',
              }),
            ),
            title: t.Optional(t.String({ description: 'Title of the custom question.' })),
            type: t.Optional(
              t.UnionEnum(['short', 'single'], {
                description: 'Type of the question being asked.',
                default: undefined,
              }),
            ),
          }),
          { description: 'Array of Registrant Custom Questions' },
        ),
      ),
      questions: t.Optional(
        t.Array(
          t.Object({
            field_name: t.Optional(
              t.UnionEnum(
                [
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
                ],
                { description: 'Field name of the question.', default: undefined },
              ),
            ),
            required: t.Optional(
              t.Boolean({
                description:
                  'Indicates whether or not the displayed fields are required to be filled out by registrants.',
              }),
            ),
          }),
          { description: 'Array of Registrant Questions' },
        ),
      ),
    },
    { title: 'Meeting Registrant Questions', description: 'Meeting Registrant Questions' },
  ),
  meetingRegistrantStatusParams: t.Object({
    meetingId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  meetingRegistrantStatusQuery: t.Object({ occurrence_id: t.Optional(t.String()) }),
  meetingRegistrantStatusBody: t.Object({
    action: t.UnionEnum(['approve', 'cancel', 'deny'], {
      description:
        "Registrant Status:<br>`approve` - Approve registrant.<br>`cancel` - Cancel previously approved registrant's registration.<br>`deny` - Deny registrant.",
      default: undefined,
    }),
    registrants: t.Optional(
      t.Array(t.Object({ email: t.Optional(t.String()), id: t.Optional(t.String()) }), {
        description: 'List of registrants.',
      }),
    ),
  }),
  meetingregistrantdeleteParams: t.Object({
    meetingId: t.Integer({ maximum: 9007199254740991 }),
    registrantId: t.String(),
  }),
  meetingregistrantdeleteQuery: t.Object({ occurrence_id: t.Optional(t.String()) }),
  meetingStatusParams: t.Object({
    meetingId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  meetingStatusBody: t.Object({
    action: t.Optional(
      t.UnionEnum(['end', 'recover'], {
        description:
          '`end` - End a meeting.<br>\n`recover` - [Recover](https://support.zoom.us/hc/en-us/articles/360038297111-Recover-a-deleted-meeting) a deleted meeting.\n',
        default: undefined,
      }),
    ),
  }),
} as const

export type MeetingsModel = {
  [k in keyof typeof MeetingsModel]: UnwrapSchema<(typeof MeetingsModel)[k]>
}
