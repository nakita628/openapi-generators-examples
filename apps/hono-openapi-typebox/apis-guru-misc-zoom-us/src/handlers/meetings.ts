import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const meetingsHandler = new Hono()
  .get(
    '/meetings/:meetingId',
    describeRoute({
      description:
        'Retrieve the details of a meeting.<br><br>\n**Scopes:** `meeting:read:admin` `meeting:read`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light` \n\n',
      operationId: 'meeting',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    agenda: 'API overview',
                    created_at: '2019-09-09T15:54:24Z',
                    duration: 60,
                    host_id: 'ABcdofjdogh11111',
                    id: 1234555466,
                    join_url: 'https://zoom.us/j/1234555466',
                    settings: {
                      alternative_hosts: 'kjxckfjxgfgjdfk@dkjfhdskhf.com',
                      approval_type: 2,
                      audio: 'both',
                      auto_recording: 'local',
                      close_registration: false,
                      cn_meeting: false,
                      enforce_login: false,
                      enforce_login_domains: 'mycompanydomain.com',
                      global_dial_in_countries: ['US'],
                      global_dial_in_numbers: [
                        {
                          city: 'New York',
                          country: 'US',
                          country_name: 'US',
                          number: '+1 000011100',
                          type: 'toll',
                        },
                        {
                          city: 'San Jose',
                          country: 'US',
                          country_name: 'US',
                          number: '+1 6699006833',
                          type: 'toll',
                        },
                        {
                          city: 'San Jose',
                          country: 'US',
                          country_name: 'US',
                          number: '+1 221122112211',
                          type: 'toll',
                        },
                      ],
                      host_video: false,
                      in_meeting: false,
                      join_before_host: true,
                      mute_upon_entry: false,
                      participant_video: false,
                      registrants_confirmation_email: true,
                      registrants_email_notification: true,
                      use_pmi: false,
                      waiting_room: false,
                      watermark: false,
                    },
                    start_time: '2019-08-30T22:00:00Z',
                    start_url:
                      'https://zoom.us/1234555466/cdknfdffgggdfg4MDUxNjY0LCJpYXQiOjE1NjgwNDQ0NjQsImFpZCI6IjRBOWR2QkRqVHphd2J0amxoejNQZ1EiLCJjaWQiOiIifQ.Pz_msGuQwtylTtYQ',
                    status: 'waiting',
                    timezone: 'America/New_York',
                    topic: 'My API Test',
                    type: 2,
                    uuid: 'iAABBBcccdddd7A==',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      assistant_id: Type.Optional(
                        Type.String({
                          description:
                            'Unique identifier of the scheduler who scheduled this meeting on behalf of the host. This field is only returned if you used "schedule_for" option in the [Create a Meeting API request](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meetingcreate).',
                        }),
                      ),
                      host_email: Type.Optional(
                        Type.String({
                          format: 'email',
                          description: 'Email address of the meeting host.',
                        }),
                      ),
                      host_id: Type.Optional(
                        Type.String({
                          description: 'ID of the user who is set as host of meeting.',
                        }),
                      ),
                      id: Type.Optional(
                        Type.Integer({
                          description:
                            '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                        }),
                      ),
                      uuid: Type.Optional(
                        Type.String({
                          description:
                            "Unique meeting ID. Each meeting instance will generate its own Meeting UUID (i.e., after a meeting ends, a new UUID will be generated for the next instance of the meeting). You can retrieve a list of UUIDs from past meeting instances using [this API](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/pastmeetings) . Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.\n",
                        }),
                      ),
                    }),
                    Type.Object(
                      {
                        agenda: Type.Optional(
                          Type.String({ maxLength: 2000, description: 'Meeting description' }),
                        ),
                        created_at: Type.Optional(
                          Type.String({ format: 'date-time', description: 'Time of creation. ' }),
                        ),
                        duration: Type.Optional(Type.Integer({ description: 'Meeting duration.' })),
                        encrypted_password: Type.Optional(
                          Type.String({
                            description: 'Encrypted passcode for third party endpoints (H323/SIP).',
                          }),
                        ),
                        h323_password: Type.Optional(
                          Type.String({ description: 'H.323/SIP room system passcode.' }),
                        ),
                        join_url: Type.Optional(
                          Type.String({
                            description:
                              'URL for participants to join the meeting. This URL should only be shared with users that you would like to invite for the meeting.',
                          }),
                        ),
                        occurrences: Type.Optional(
                          Type.Array(
                            Type.Object(
                              {
                                duration: Type.Optional(Type.Integer({ description: 'Duration.' })),
                                occurrence_id: Type.Optional(
                                  Type.String({
                                    description:
                                      'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
                                  }),
                                ),
                                start_time: Type.Optional(
                                  Type.String({ format: 'date-time', description: 'Start time.' }),
                                ),
                                status: Type.Optional(
                                  Type.String({ description: 'Occurrence status.' }),
                                ),
                              },
                              {
                                description:
                                  'Occurence object. This object is only returned for Recurring Webinars.',
                              },
                            ),
                            { description: 'Array of occurrence objects.' },
                          ),
                        ),
                        password: Type.Optional(Type.String({ description: 'Meeting passcode.' })),
                        pmi: Type.Optional(
                          Type.Integer({
                            description:
                              'Personal Meeting Id. Only used for scheduled meetings and recurring meetings with no fixed time.',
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
                              type: Type.Union(
                                [Type.Literal(1), Type.Literal(2), Type.Literal(3)],
                                {
                                  description:
                                    'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
                                },
                              ),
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
                                  [
                                    Type.Literal('both'),
                                    Type.Literal('telephony'),
                                    Type.Literal('voip'),
                                  ],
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
                                  [
                                    Type.Literal('local'),
                                    Type.Literal('cloud'),
                                    Type.Literal('none'),
                                  ],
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
                                            Type.String({
                                              description: 'Name of the breakout room.',
                                            }),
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
                                Type.Boolean({
                                  description: 'Host meeting in China.',
                                  default: false,
                                }),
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
                                        description:
                                          'Value of the custom key associated with the user.',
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
                                Type.Union(
                                  [Type.Literal('enhanced_encryption'), Type.Literal('e2ee')],
                                  {
                                    description:
                                      'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                                  },
                                ),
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
                                        description:
                                          'City of the number, if any. For example, Chicago.',
                                      }),
                                    ),
                                    country: Type.Optional(
                                      Type.String({
                                        description: 'Country code. For example, BR.',
                                      }),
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
                                Type.Boolean({
                                  description: 'Start video when the host joins the meeting.',
                                }),
                              ),
                              in_meeting: Type.Optional(
                                Type.Boolean({
                                  description: 'Host meeting in India.',
                                  default: false,
                                }),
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
                                      {
                                        description: 'Information associated with the interpreter.',
                                      },
                                    ),
                                  ),
                                }),
                              ),
                              meeting_authentication: Type.Optional(
                                Type.Boolean({
                                  description:
                                    '`true`- Only authenticated users can join meetings.',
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
                                Type.Boolean({
                                  description: 'Enable waiting room',
                                  default: false,
                                }),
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
                        ),
                        start_time: Type.Optional(
                          Type.String({
                            format: 'date-time',
                            description:
                              'Meeting start time in GMT/UTC. Start time will not be returned if the meeting is an **instant** meeting. \n',
                          }),
                        ),
                        start_url: Type.Optional(
                          Type.String({
                            description:
                              '<br><aside>The <code>start_url</code> of a Meeting is a URL using which a host or an alternative host can start the Meeting. \n\nThe expiration time for the <code>start_url</code> field listed in the response of [Create a Meeting API](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meetingcreate) is two hours for all regular users. \n\t\nFor users created using the <code>custCreate</code> option via the [Create Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usercreate) API, the expiration time of the <code>start_url</code> field is 90 days.\n\t\nFor security reasons, to retrieve the updated value for the <code>start_url</code> field programmatically (after the expiry time), you must call the [Retrieve a Meeting API](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meeting) and refer to the value of the <code>start_url</code> field in the response.</aside><br>This URL should only be used by the host of the meeting and **should not be shared with anyone other than the host** of the meeting as anyone with this URL will be able to login to the Zoom Client as the host of the meeting.',
                          }),
                        ),
                        status: Type.Optional(
                          Type.Union([Type.Literal('waiting'), Type.Literal('started')], {
                            description: 'Meeting status',
                          }),
                        ),
                        timezone: Type.Optional(
                          Type.String({
                            description: 'Timezone to format the meeting start time on the .',
                          }),
                        ),
                        topic: Type.Optional(Type.String({ description: 'Meeting topic.' })),
                        tracking_fields: Type.Optional(
                          Type.Array(
                            Type.Object({
                              field: Type.Optional(
                                Type.String({ description: 'Label of the tracking field.' }),
                              ),
                              value: Type.Optional(
                                Type.String({ description: 'Value for the field.' }),
                              ),
                              visible: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Indicates whether the [tracking field](https://support.zoom.us/hc/en-us/articles/115000293426-Scheduling-Tracking-Fields) is visible in the meeting scheduling options in the Zoom Web Portal or not.\n\n`true`: Tracking field is visible. <br>\n\n`false`: Tracking field is not visible to the users when they look at the meeting details in the Zoom Web Portal but the field was used while scheduling this meeting via API. An invisible tracking field can be used by users while scheduling meetings via API only. ',
                                }),
                              ),
                            }),
                            { description: 'Tracking fields' },
                          ),
                        ),
                        type: Type.Optional(
                          Type.Union(
                            [Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(8)],
                            {
                              description:
                                'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`4` - PMI Meeting<br>\n`8` - Recurring meeting with a fixed time.',
                              default: 2,
                            },
                          ),
                        ),
                      },
                      { description: 'Meeting object.' },
                    ),
                  ]),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      assistant_id: Type.Optional(
                        Type.String({
                          description:
                            'Unique identifier of the scheduler who scheduled this meeting on behalf of the host. This field is only returned if you used "schedule_for" option in the [Create a Meeting API request](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meetingcreate).',
                        }),
                      ),
                      host_email: Type.Optional(
                        Type.String({
                          format: 'email',
                          description: 'Email address of the meeting host.',
                        }),
                      ),
                      host_id: Type.Optional(
                        Type.String({
                          description: 'ID of the user who is set as host of meeting.',
                        }),
                      ),
                      id: Type.Optional(
                        Type.Integer({
                          description:
                            '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                        }),
                      ),
                      uuid: Type.Optional(
                        Type.String({
                          description:
                            "Unique meeting ID. Each meeting instance will generate its own Meeting UUID (i.e., after a meeting ends, a new UUID will be generated for the next instance of the meeting). You can retrieve a list of UUIDs from past meeting instances using [this API](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/pastmeetings) . Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.\n",
                        }),
                      ),
                    }),
                    Type.Object(
                      {
                        agenda: Type.Optional(
                          Type.String({ maxLength: 2000, description: 'Meeting description' }),
                        ),
                        created_at: Type.Optional(
                          Type.String({ format: 'date-time', description: 'Time of creation. ' }),
                        ),
                        duration: Type.Optional(Type.Integer({ description: 'Meeting duration.' })),
                        encrypted_password: Type.Optional(
                          Type.String({
                            description: 'Encrypted passcode for third party endpoints (H323/SIP).',
                          }),
                        ),
                        h323_password: Type.Optional(
                          Type.String({ description: 'H.323/SIP room system passcode.' }),
                        ),
                        join_url: Type.Optional(
                          Type.String({
                            description:
                              'URL for participants to join the meeting. This URL should only be shared with users that you would like to invite for the meeting.',
                          }),
                        ),
                        occurrences: Type.Optional(
                          Type.Array(
                            Type.Object(
                              {
                                duration: Type.Optional(Type.Integer({ description: 'Duration.' })),
                                occurrence_id: Type.Optional(
                                  Type.String({
                                    description:
                                      'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
                                  }),
                                ),
                                start_time: Type.Optional(
                                  Type.String({ format: 'date-time', description: 'Start time.' }),
                                ),
                                status: Type.Optional(
                                  Type.String({ description: 'Occurrence status.' }),
                                ),
                              },
                              {
                                description:
                                  'Occurence object. This object is only returned for Recurring Webinars.',
                              },
                            ),
                            { description: 'Array of occurrence objects.' },
                          ),
                        ),
                        password: Type.Optional(Type.String({ description: 'Meeting passcode.' })),
                        pmi: Type.Optional(
                          Type.Integer({
                            description:
                              'Personal Meeting Id. Only used for scheduled meetings and recurring meetings with no fixed time.',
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
                              type: Type.Union(
                                [Type.Literal(1), Type.Literal(2), Type.Literal(3)],
                                {
                                  description:
                                    'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
                                },
                              ),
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
                                  [
                                    Type.Literal('both'),
                                    Type.Literal('telephony'),
                                    Type.Literal('voip'),
                                  ],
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
                                  [
                                    Type.Literal('local'),
                                    Type.Literal('cloud'),
                                    Type.Literal('none'),
                                  ],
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
                                            Type.String({
                                              description: 'Name of the breakout room.',
                                            }),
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
                                Type.Boolean({
                                  description: 'Host meeting in China.',
                                  default: false,
                                }),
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
                                        description:
                                          'Value of the custom key associated with the user.',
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
                                Type.Union(
                                  [Type.Literal('enhanced_encryption'), Type.Literal('e2ee')],
                                  {
                                    description:
                                      'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                                  },
                                ),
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
                                        description:
                                          'City of the number, if any. For example, Chicago.',
                                      }),
                                    ),
                                    country: Type.Optional(
                                      Type.String({
                                        description: 'Country code. For example, BR.',
                                      }),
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
                                Type.Boolean({
                                  description: 'Start video when the host joins the meeting.',
                                }),
                              ),
                              in_meeting: Type.Optional(
                                Type.Boolean({
                                  description: 'Host meeting in India.',
                                  default: false,
                                }),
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
                                      {
                                        description: 'Information associated with the interpreter.',
                                      },
                                    ),
                                  ),
                                }),
                              ),
                              meeting_authentication: Type.Optional(
                                Type.Boolean({
                                  description:
                                    '`true`- Only authenticated users can join meetings.',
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
                                Type.Boolean({
                                  description: 'Enable waiting room',
                                  default: false,
                                }),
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
                        ),
                        start_time: Type.Optional(
                          Type.String({
                            format: 'date-time',
                            description:
                              'Meeting start time in GMT/UTC. Start time will not be returned if the meeting is an **instant** meeting. \n',
                          }),
                        ),
                        start_url: Type.Optional(
                          Type.String({
                            description:
                              '<br><aside>The <code>start_url</code> of a Meeting is a URL using which a host or an alternative host can start the Meeting. \n\nThe expiration time for the <code>start_url</code> field listed in the response of [Create a Meeting API](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meetingcreate) is two hours for all regular users. \n\t\nFor users created using the <code>custCreate</code> option via the [Create Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usercreate) API, the expiration time of the <code>start_url</code> field is 90 days.\n\t\nFor security reasons, to retrieve the updated value for the <code>start_url</code> field programmatically (after the expiry time), you must call the [Retrieve a Meeting API](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meeting) and refer to the value of the <code>start_url</code> field in the response.</aside><br>This URL should only be used by the host of the meeting and **should not be shared with anyone other than the host** of the meeting as anyone with this URL will be able to login to the Zoom Client as the host of the meeting.',
                          }),
                        ),
                        status: Type.Optional(
                          Type.Union([Type.Literal('waiting'), Type.Literal('started')], {
                            description: 'Meeting status',
                          }),
                        ),
                        timezone: Type.Optional(
                          Type.String({
                            description: 'Timezone to format the meeting start time on the .',
                          }),
                        ),
                        topic: Type.Optional(Type.String({ description: 'Meeting topic.' })),
                        tracking_fields: Type.Optional(
                          Type.Array(
                            Type.Object({
                              field: Type.Optional(
                                Type.String({ description: 'Label of the tracking field.' }),
                              ),
                              value: Type.Optional(
                                Type.String({ description: 'Value for the field.' }),
                              ),
                              visible: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Indicates whether the [tracking field](https://support.zoom.us/hc/en-us/articles/115000293426-Scheduling-Tracking-Fields) is visible in the meeting scheduling options in the Zoom Web Portal or not.\n\n`true`: Tracking field is visible. <br>\n\n`false`: Tracking field is not visible to the users when they look at the meeting details in the Zoom Web Portal but the field was used while scheduling this meeting via API. An invisible tracking field can be used by users while scheduling meetings via API only. ',
                                }),
                              ),
                            }),
                            { description: 'Tracking fields' },
                          ),
                        ),
                        type: Type.Optional(
                          Type.Union(
                            [Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(8)],
                            {
                              description:
                                'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`4` - PMI Meeting<br>\n`8` - Recurring meeting with a fixed time.',
                              default: 2,
                            },
                          ),
                        ),
                      },
                      { description: 'Meeting object.' },
                    ),
                  ]),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nMeeting object returned.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\n**Error Code:** `1010`<br>\nUser not found on this account: {accountId}.<br>**Error Code:** `3000`<br>\nCannot access webinar info.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\nMeeting not found.<br>\n**Error Code:** `1001`<br>\nUser not exist: {userId}.<br>**Error Code:** `3001`<br>\nMeeting {meetingId} is not found or has expired.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get a meeting',
      tags: ['Meetings'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/meetings/:meetingId',
    describeRoute({
      description:
        'Delete a meeting.<br><br>\n**Scopes:** `meeting:write:admin` `meeting:write`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light` \n\n',
      operationId: 'meetingDelete',
      responses: {
        '204': { description: '**HTTP Status Code**: `204` <br>\nMeeting deleted.' },
        '400': {
          description:
            '**HTTP Status Code**: `400` <br>\n**Error Code**: `1010` <br>\nUser does not belong to this account: {accountId}.<br>\n**Error Code**: `3000` <br>Cannot access meeting information.<br>Invalid occurrence_id.<br>\n**Error Code**: `3002` <br>\nSorry, you cannot delete this meeting since it is in progress.<br>**Error Code**: `3003` <br>You are not the meeting host.<br>\n**Error Code**: `3007` <br>Sorry, you cannot delete this meeting since it has ended.<br>**Error Code**: `3018` <br>\nNot allowed to delete PMI.<br>**Error Code**: `3037` <br>Not allowed to delete PAC.\n\n\n\n',
        },
        '404': {
          description:
            '**HTTP Status Code**: `404` <br>\nMeeting not found.\n**Error Code**: `1001` <br>\nUser does not exist: {userId}.<br>\n**Error Code**: `3001` <br>\nMeeting with this {meetingId} is not found or has expired.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Delete a meeting',
      tags: ['Meetings'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/meetings/:meetingId',
    describeRoute({
      description:
        'Update the details of a meeting.<br>This API has a rate limit of 100 requests per day. Therefore, a meeting can only be updated for a maximum of 100 times within a 24 hour window.<br>\n**Scopes:** `meeting:write:admin` `meeting:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
      operationId: 'meetingUpdate',
      responses: {
        '204': { description: '**HTTP Status Code:** `204`<br>\nMeeting updated.' },
        '300': {
          description:
            '**Error Code:** `300`<br>\nInvalid enforce_login_domains, separate multiple domains by semicolon.<br>\nA maximum of {rateLimitNumber} meetings can be created/updated for a single user in one day.\n',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\n**Error Code:** `1010`<br>\nUser not found on this account: {accountId}.<br>\n**Error Code:** `3000`<br>\nCannot access meeting information.<br>\n**Error Code:** `3003`<br>\nYou are not the meeting host.\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\nMeeting not found.<br>\n**Error Code:** `1001`<br>\nUser does not exist: {userId}.<br>\n**Error Code:** `3001`<br>\nA meeting with this {meetingId} is not found or has expired.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Update a meeting',
      tags: ['Meetings'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ occurrence_id: Type.Optional(Type.String()) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
                        Type.Boolean({
                          description: 'Start video when the host joins the meeting.',
                        }),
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
    ),
    validator(
      'form',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/meetings/:meetingId/batch_polls',
    describeRoute({
      description:
        "Polls allow the meeting host to survey attendees. Use this API to create batch [polls](https://support.zoom.us/hc/en-us/articles/213756303-Polling-for-Meetings) for a meeting.<br><br>\n\n**Scopes**: `meeting:write:admin` `meeting:write`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites**:<br>\n* Host user type must be **Pro** or higher plan.\n* Polling feature must be enabled in the host's account.\n* Meeting must be a scheduled meeting. Instant meetings do not have polling features enabled.",
      operationId: 'createBatchPolls',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    polls: [
                      {
                        id: 'ex eiusmod',
                        questions: [
                          {
                            answers: [
                              'est officia',
                              'dolor amet consectetur ad',
                              'irure consectetur enim commodo',
                            ],
                            name: 'in mollit cillum adipisicing ullamco',
                            type: 'consectetur magna et',
                          },
                          {
                            answers: [
                              'ut ut',
                              'non pariatur dolore eiusmod consectetur',
                              'pariatur deserunt in dolore et',
                              'deserunt exercitation incididunt nostrud dolore',
                              'dolor sit in laboris eiusmod',
                            ],
                            name: 'non proident dolor eiusmod consectetur',
                            type: 'et deserunt nisi ',
                          },
                          {
                            answers: ['dolor mollit', 'dolore Lorem voluptate'],
                            name: 'minim',
                            type: 'velit labore',
                          },
                        ],
                        status: 'Excepteur Lorem dolor exercitation',
                        title: 'in dolore culpa ad qui',
                      },
                      {
                        id: 'mollit do',
                        questions: [
                          {
                            answers: ['culpa ', 'aliquip dolore'],
                            name: 'exercitation consectetur officia do',
                            type: 'id ex consequat culpa',
                          },
                          {
                            answers: [
                              'ullamco consequat ut id esse',
                              'veniam eiusmod anim laborum',
                            ],
                            name: 'proident ad',
                            type: 'Lorem nostrud nulla',
                          },
                          {
                            answers: [
                              'nostrud voluptate eu velit',
                              'non labore dolor ad eiusmod',
                              'vo',
                            ],
                            name: 'sint cillum ut',
                            type: 'in enim',
                          },
                          {
                            answers: ['sunt voluptate', 'reprehenderit ea', 'sunt aute', 'elit'],
                            name: 'eu ullamco',
                            type: 'anim dolor sunt',
                          },
                          {
                            answers: ['nulla Duis'],
                            name: 'sit enim consequat cupidatat',
                            type: 'cillum adipisicing',
                          },
                        ],
                        status: 'deserunt id occaecat nisi qui',
                        title: 'est incididunt in dolore tempor',
                      },
                      {
                        id: 'qui ',
                        questions: [
                          {
                            answers: [
                              'laboris laborum',
                              'nostrud sit dolore veniam',
                              'sunt commodo amet dolor ex',
                            ],
                            name: 'ullamco et pariatur',
                            type: 'proident',
                          },
                          {
                            answers: ['anim magna ut Lorem'],
                            name: 'adipisicing dolor culpa commodo',
                            type: 'aliquip veniam',
                          },
                          {
                            answers: [
                              'sunt dolor Excepteur amet ',
                              'qui pariatur esse id fugiat',
                              'aliquip',
                            ],
                            name: 'laborum nisi',
                            type: 'in Duis qui Excepteur aute',
                          },
                        ],
                        status: 'ut Ut esse',
                        title: 'ullamco dolore',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    polls: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Optional(Type.String({ description: 'Meeting Poll ID' })),
                          questions: Type.Optional(
                            Type.Array(
                              Type.Object({
                                answers: Type.Optional(
                                  Type.Array(Type.String(), { description: 'Answers to questons' }),
                                ),
                                name: Type.Optional(
                                  Type.String({ description: 'Name of question.' }),
                                ),
                                type: Type.Optional(
                                  Type.Union([Type.Literal('single'), Type.Literal('multiple')], {
                                    description: 'Poll question and answer type.',
                                  }),
                                ),
                              }),
                            ),
                          ),
                          status: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('notstart'),
                                Type.Literal('started'),
                                Type.Literal('ended'),
                                Type.Literal('sharing'),
                              ],
                              {
                                description:
                                  'Status of the Meeting Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
                              },
                            ),
                          ),
                          title: Type.Optional(Type.String({ description: 'Title for the Poll' })),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    polls: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Optional(Type.String({ description: 'Meeting Poll ID' })),
                          questions: Type.Optional(
                            Type.Array(
                              Type.Object({
                                answers: Type.Optional(
                                  Type.Array(Type.String(), { description: 'Answers to questons' }),
                                ),
                                name: Type.Optional(
                                  Type.String({ description: 'Name of question.' }),
                                ),
                                type: Type.Optional(
                                  Type.Union([Type.Literal('single'), Type.Literal('multiple')], {
                                    description: 'Poll question and answer type.',
                                  }),
                                ),
                              }),
                            ),
                          ),
                          status: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('notstart'),
                                Type.Literal('started'),
                                Type.Literal('ended'),
                                Type.Literal('sharing'),
                              ],
                              {
                                description:
                                  'Status of the Meeting Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
                              },
                            ),
                          ),
                          title: Type.Optional(Type.String({ description: 'Title for the Poll' })),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `201` <br>\nMeeting Poll Created',
        },
        '400': {
          description:
            '**HTTP Status Code:** `404` **Not Found** <br>\n**Error Code:** `300` <br>\nInvalid Meeting ID.\n**Error Code:** `300` <br>\nMeeting id does not exist.\n**Error Code:** `3000` <br>\nCannot access meeting information.\n**Error Code:** `3001`<br>\nMeeting does not exist: {meetingId}.<br>\n**Error Code:** `4400`<br>\nPolling has not been enabled for this meeting: {meetingId}.\n**Error Code:** `4400`<br>\nYou can add a maximum of 25 polls.',
        },
      },
      summary: 'Perform batch poll creation',
      tags: ['Meetings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ meetingId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    validator(
      'form',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/invitation',
    describeRoute({
      description:
        'Retrieve the meeting invite note that was sent for a specific meeting.<br><br>\n**Scopes:** `meeting:read:admin` `meeting:read`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
      operationId: 'meetingInvitation',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    invitation:
                      'Shrijana G is inviting you to a scheduled Zoom meeting.\r\n\r\nTopic: MyTestMeeting\r\nTime: Jul 31, 2019 04:00 PM Pacific Time (US and Canada)\r\n\r\nJoin Zoom Meeting\r\nhttps://zoom.us/j/000000\r\n\r\nOne tap mobile\r\n+000000',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      invitation: Type.Optional(
                        Type.String({ description: 'Meeting invitation.' }),
                      ),
                    },
                    { description: 'Meeting invitation details.' },
                  ),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      invitation: Type.Optional(
                        Type.String({ description: 'Meeting invitation.' }),
                      ),
                    },
                    { description: 'Meeting invitation details.' },
                  ),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nMeeting invitation returned.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get meeting invitation',
      tags: ['Meetings'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/livestream',
    describeRoute({
      description:
        "Zoom allows users to [live stream a meeting](https://support.zoom.us/hc/en-us/articles/115001777826-Live-Streaming-Meetings-or-Webinars-Using-a-Custom-Service) to a custom platform. Use this API to get a meeting's live stream configuration details such as Stream URL, Stream Key and Page URL.<br><br>\n**Prerequisites:**<br>\n* Meeting host must be a licensed user with a Pro or higher plan.<br>\n* Live streaming details must have been [configured](https://support.zoom.us/hc/en-us/articles/115001777826-Live-Streaming-Meetings-or-Webinars-Using-a-Custom-Service#h_01589a6f-a40a-4e18-a448-cb746e52ebc5) for the meeting.<br><br>\n**Scopes:** `meeting:read:admin` `meeting:read`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n\n\n",
      operationId: 'getLiveStreamDetails',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    page_url: 'https://somecompany.com/livestream/123',
                    stream_key: 'Contact It@somecompany.com',
                    stream_url: 'https://somecompany.com/livestream',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    page_url: Type.Optional(
                      Type.String({
                        description:
                          'Live streaming page URL. This is the URL using which anyone can view the live stream of the meeting.',
                      }),
                    ),
                    stream_key: Type.Optional(Type.String({ description: 'Stream Key.' })),
                    stream_url: Type.Optional(Type.String({ description: 'Stream URL.' })),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    page_url: Type.Optional(
                      Type.String({
                        description:
                          'Live streaming page URL. This is the URL using which anyone can view the live stream of the meeting.',
                      }),
                    ),
                    stream_key: Type.Optional(Type.String({ description: 'Stream Key.' })),
                    stream_url: Type.Optional(Type.String({ description: 'Stream URL.' })),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200` **OK**<br>\nLive Stream details returned.\n\n',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `300`<br>\nMissing meetingId<br>\nInvalid meetingId<br><br>\n**Error Code:** `1010`<br>\nUser does not belong to this account: {accountId}\n\n\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br>\n**Error Code:** `1001`<br>\nUser {userId} does not exist.\n\n',
        },
      },
      summary: 'Get live stream details',
      tags: ['Meetings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ meetingId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/meetings/:meetingId/livestream',
    describeRoute({
      description:
        "Zoom allows users to [live stream a meeting](https://support.zoom.us/hc/en-us/articles/115001777826-Live-Streaming-Meetings-or-Webinars-Using-a-Custom-Service) to a custom platform. Use this API to update a meeting's live stream information.<br><br>\n**Prerequisites:**<br>\n* Meeting host must have a Pro license.<br>\n**Scopes:** `meeting:write:admin` `meeting:write`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n\n",
      operationId: 'meetingLiveStreamUpdate',
      responses: {
        '204': { description: '**HTTP Status Code:** `204`<br>\nMeeting live stream updated.' },
        '300': {
          description: '**Error Code:** `300` <br>Missing meetingId <br> Invalid meetingId.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>**Error Code:** `1010` <br>\n User does not belong to this account: {accountId}.<br>\n **Error Code:** `3000` Cannot access webinar info.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>**Error Code:** `1001` <br>User {userId} does not exist.\n',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Update a live stream',
      tags: ['Meetings'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    validator(
      'form',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/meetings/:meetingId/livestream/status',
    describeRoute({
      description:
        "Zoom allows users to [live stream a meeting](https://support.zoom.us/hc/en-us/articles/115001777826-Live-Streaming-Meetings-or-Webinars-Using-a-Custom-Service) to a custom platform. Use this API to update the status of a meeting's live stream.<br><br>\n**Prerequisites:**<br>\n* Meeting host must have a Pro license.<br>\n**Scopes:** `meeting:write:admin` `meeting:write`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light` \n\n",
      operationId: 'meetingLiveStreamStatusUpdate',
      responses: {
        '204': {
          description: '**HTTP Status Code:** `204` <br>\nMeeting live stream updated.\n\n',
        },
        '300': {
          description: '**Error Code:** `300` <br>\nMissing meetingId.<br>\nInvalid meetingId',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` <br>\n**Error Code:**`3000`<br>\nCannot access webinar info.<br>\n**Error Code:**`1010`<br>User does not belong to this account: {accountId}.\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` <br>\n**Error Code:**`1001`<br>\nUser {userId} does not exist.<br>\n',
        },
        '429': {
          description:
            '**HTTP Status Code:** `429`<br>Too many requests submitted to start the live stream of this meeting: {meetingId}. If the live stream has not already started, retry making a new request after 30 seconds.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Update Live Stream Status',
      tags: ['Meetings'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    validator(
      'form',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/polls',
    describeRoute({
      description:
        'Polls allow the meeting host to survey attendees. Use this API to list [polls](https://support.zoom.us/hc/en-us/articles/213756303-Polling-for-Meetings) of a meeting.<br><br>\n\n**Scopes**: `meeting:read:admin` `meeting:read`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites**:<br>\n* Host user type must be **Pro** or higher plan.\n* Meeting must be a scheduled meeting. Instant meetings do not have polling features enabled.',
      operationId: 'meetingPolls',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    polls: [
                      {
                        id: 'YB33NcABCdg_g1AAAxTQ',
                        questions: [
                          {
                            answers: ['Extremely useful', 'Somewhat useful', 'Not useful at all'],
                            name: 'How useful was this meeting?',
                            type: 'multiple',
                          },
                        ],
                        status: 'notstart',
                        title: 'Meeting Usefulness',
                      },
                    ],
                    total_records: 1,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    polls: Type.Optional(
                      Type.Array(
                        Type.Intersect([
                          Type.Object({
                            id: Type.Optional(Type.String({ description: 'ID of Poll' })),
                            status: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('notstart'),
                                  Type.Literal('started'),
                                  Type.Literal('ended'),
                                  Type.Literal('sharing'),
                                ],
                                {
                                  description:
                                    'Status of Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
                                },
                              ),
                            ),
                          }),
                          Type.Object(
                            {
                              questions: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    answers: Type.Optional(
                                      Type.Array(Type.String(), {
                                        description: 'Answers to the questions',
                                      }),
                                    ),
                                    name: Type.Optional(
                                      Type.String({
                                        description: 'Question to be asked to the attendees.',
                                      }),
                                    ),
                                    type: Type.Optional(
                                      Type.Union(
                                        [Type.Literal('single'), Type.Literal('multiple')],
                                        {
                                          description:
                                            'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                                        },
                                      ),
                                    ),
                                  }),
                                  { description: 'Array of Polls' },
                                ),
                              ),
                              title: Type.Optional(
                                Type.String({ description: 'Title for the poll.' }),
                              ),
                            },
                            { description: 'Poll' },
                          ),
                        ]),
                        { description: 'Array of Polls' },
                      ),
                    ),
                    total_records: Type.Optional(
                      Type.Integer({
                        description: 'The number of all records available across pages',
                      }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    polls: Type.Optional(
                      Type.Array(
                        Type.Intersect([
                          Type.Object({
                            id: Type.Optional(Type.String({ description: 'ID of Poll' })),
                            status: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('notstart'),
                                  Type.Literal('started'),
                                  Type.Literal('ended'),
                                  Type.Literal('sharing'),
                                ],
                                {
                                  description:
                                    'Status of Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
                                },
                              ),
                            ),
                          }),
                          Type.Object(
                            {
                              questions: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    answers: Type.Optional(
                                      Type.Array(Type.String(), {
                                        description: 'Answers to the questions',
                                      }),
                                    ),
                                    name: Type.Optional(
                                      Type.String({
                                        description: 'Question to be asked to the attendees.',
                                      }),
                                    ),
                                    type: Type.Optional(
                                      Type.Union(
                                        [Type.Literal('single'), Type.Literal('multiple')],
                                        {
                                          description:
                                            'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                                        },
                                      ),
                                    ),
                                  }),
                                  { description: 'Array of Polls' },
                                ),
                              ),
                              title: Type.Optional(
                                Type.String({ description: 'Title for the poll.' }),
                              ),
                            },
                            { description: 'Poll' },
                          ),
                        ]),
                        { description: 'Array of Polls' },
                      ),
                    ),
                    total_records: Type.Optional(
                      Type.Integer({
                        description: 'The number of all records available across pages',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** <br>\nList polls of a Meeting  returned',
        },
        '404': { description: '**Error Code:** `404`\nMeeting Poll not found' },
      },
      security: [{ OAuth: [] }],
      summary: 'List meeting polls',
      tags: ['Meetings'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/meetings/:meetingId/polls',
    describeRoute({
      description:
        "Polls allow the meeting host to survey attendees. Use this API to create a [poll](https://support.zoom.us/hc/en-us/articles/213756303-Polling-for-Meetings) for a meeting.<br><br>\n\n**Scopes**: `meeting:write:admin` `meeting:write`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites**:<br>\n* Host user type must be **Pro** or higher plan.\n* Polling feature must be enabled in the host's account.\n* Meeting must be a scheduled meeting. Instant meetings do not have polling features enabled.",
      operationId: 'meetingPollCreate',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    id: 'abcdaaaeefffhhh',
                    questions: [
                      {
                        answers: ['Extremely useful', 'Somewhat useful', 'Not useful at all'],
                        name: 'How useful was this meeting?',
                        type: 'multiple',
                      },
                    ],
                    status: 'notstart',
                    title: 'Meeting Usefulness',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      id: Type.Optional(Type.String({ description: 'Meeting Poll ID' })),
                      status: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('notstart'),
                            Type.Literal('started'),
                            Type.Literal('ended'),
                            Type.Literal('sharing'),
                          ],
                          {
                            description:
                              'Status of the Meeting Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
                          },
                        ),
                      ),
                    }),
                    Type.Object(
                      {
                        questions: Type.Optional(
                          Type.Array(
                            Type.Object({
                              answers: Type.Optional(
                                Type.Array(Type.String(), {
                                  description: 'Answers to the questions',
                                }),
                              ),
                              name: Type.Optional(
                                Type.String({
                                  description: 'Question to be asked to the attendees.',
                                }),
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
                  ]),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      id: Type.Optional(Type.String({ description: 'Meeting Poll ID' })),
                      status: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('notstart'),
                            Type.Literal('started'),
                            Type.Literal('ended'),
                            Type.Literal('sharing'),
                          ],
                          {
                            description:
                              'Status of the Meeting Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
                          },
                        ),
                      ),
                    }),
                    Type.Object(
                      {
                        questions: Type.Optional(
                          Type.Array(
                            Type.Object({
                              answers: Type.Optional(
                                Type.Array(Type.String(), {
                                  description: 'Answers to the questions',
                                }),
                              ),
                              name: Type.Optional(
                                Type.String({
                                  description: 'Question to be asked to the attendees.',
                                }),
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
                  ]),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `201` <br>\nMeeting Poll Created',
          headers: {
            'Content-Location': {
              description: 'Location of created Meeting Poll',
              schema: { type: 'string' },
            },
          },
        },
        '404': { description: '**Error Code:** `404` <br>\nMeeting not found' },
      },
      security: [{ OAuth: [] }],
      summary: 'Create a meeting poll',
      tags: ['Meetings'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    validator(
      'form',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/polls/:pollId',
    describeRoute({
      description:
        'Polls allow the meeting host to survey attendees. Use this API to get information about a specific meeting [poll](https://support.zoom.us/hc/en-us/articles/213756303-Polling-for-Meetings).<br><br>\n**Scopes**: `meeting:read:admin` `meeting:read`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n\n',
      operationId: 'meetingPollGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    id: 'abcdaaaeefffhhh',
                    questions: [
                      {
                        answers: ['Extremely useful', 'Somewhat useful', 'Not useful at all'],
                        name: 'How useful was this meeting?',
                        type: 'multiple',
                      },
                    ],
                    status: 'notstart',
                    title: 'Meeting Usefulness',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      id: Type.Optional(Type.String({ description: 'Meeting Poll ID' })),
                      status: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('notstart'),
                            Type.Literal('started'),
                            Type.Literal('ended'),
                            Type.Literal('sharing'),
                          ],
                          {
                            description:
                              'Status of the Meeting Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
                          },
                        ),
                      ),
                    }),
                    Type.Object(
                      {
                        questions: Type.Optional(
                          Type.Array(
                            Type.Object({
                              answers: Type.Optional(
                                Type.Array(Type.String(), {
                                  description: 'Answers to the questions',
                                }),
                              ),
                              name: Type.Optional(
                                Type.String({
                                  description: 'Question to be asked to the attendees.',
                                }),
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
                  ]),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      id: Type.Optional(Type.String({ description: 'Meeting Poll ID' })),
                      status: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('notstart'),
                            Type.Literal('started'),
                            Type.Literal('ended'),
                            Type.Literal('sharing'),
                          ],
                          {
                            description:
                              'Status of the Meeting Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
                          },
                        ),
                      ),
                    }),
                    Type.Object(
                      {
                        questions: Type.Optional(
                          Type.Array(
                            Type.Object({
                              answers: Type.Optional(
                                Type.Array(Type.String(), {
                                  description: 'Answers to the questions',
                                }),
                              ),
                              name: Type.Optional(
                                Type.String({
                                  description: 'Question to be asked to the attendees.',
                                }),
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
                  ]),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200` <br>\nMeeting Poll object returned',
        },
        '404': { description: '**Error Code:** `404` <br>\nMeeting Poll not found.' },
      },
      security: [{ OAuth: [] }],
      summary: 'Get a meeting poll',
      tags: ['Meetings'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/meetings/:meetingId/polls/:pollId',
    describeRoute({
      description:
        'Polls allow the meeting host to survey attendees. Use this API to update information of a specific meeting [poll](https://support.zoom.us/hc/en-us/articles/213756303-Polling-for-Meetings)<br><br>\n**Scopes**: `meeting:write:admin` `meeting:write`\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light` \n\n',
      operationId: 'meetingPollUpdate',
      responses: {
        '204': { description: '**HTTP Status Code:** `204` <br>\nMeeting Poll Updated' },
        '404': { description: '**Error Code:** `404` <br>\nMeeting Poll not found' },
      },
      security: [{ OAuth: [] }],
      summary: 'Update a meeting poll',
      tags: ['Meetings'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    validator(
      'form',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/meetings/:meetingId/polls/:pollId',
    describeRoute({
      description:
        "Polls allow the meeting host to survey attendees. Use this API to delete a meeting [poll](https://support.zoom.us/hc/en-us/articles/213756303-Polling-for-Meetings).<br>\n**Scopes**: `meeting:write:admin` `meeting:write`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light` <br>\n**Prerequisites**:<br>\n* Host user type must be **Pro**.\n* Polling feature should be enabled in the host's account.\n* Meeting must be a scheduled meeting. Instant meetings do not have polling features enabled.",
      operationId: 'meetingPollDelete',
      responses: {
        '204': { description: '**HTTP Status Code:** `204` <br>\nMeeting Poll deleted' },
        '404': { description: '**Error Code:** `404`\nMeeting Poll not found' },
      },
      security: [{ OAuth: [] }],
      summary: 'Delete a meeting poll',
      tags: ['Meetings'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/recordings',
    describeRoute({
      description:
        'Get all the [recordings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-Recording#h_7420acb5-1897-4061-87b4-5b76e99c03b4) from a meeting or Webinar instance.<br><br> The recording files can be downloaded via the `download_url` property listed in the response.\n\n> To access a password protected cloud recording, add an "access_token" parameter to the download URL and provide OAuth access token or [JWT](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app) as the value of the "access_token".\n<br>\n\n**Scopes:** `recording:read:admin` `recording:read`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
      operationId: 'recordingGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    account_id: 'EABkdslfBBBdk',
                    duration: 1,
                    host_id: 'z8yBXksaAAjdhfsfdfkjgg',
                    id: 68000000031879,
                    recording_count: 3,
                    recording_files: [
                      {
                        download_url:
                          'https://api.zoom.us/recording/download/Qg75t7xZBtEbAkjdlgbfdngBBBB',
                        file_size: 37285,
                        file_type: 'MP4',
                        id: '96119skjlfhdshkjf-djkfndjf0-f791',
                        meeting_id: 'gkABCDEbbbbbbbkPuA==',
                        play_url: 'https://api.zoom.us/recording/play/Qg75t7xZBtEbAkjdlgbfdngBBBB',
                        recording_end: '2019-08-29T21:55:24Z',
                        recording_start: '2019-08-29T21:54:55Z',
                        recording_type: 'shared_screen_with_speaker_view',
                        status: 'completed',
                      },
                      {
                        download_url:
                          'https://api.zoom.us/recording/download/ABdkEEEfhlgldfjkglfghlkfdklhsg',
                        file_size: 10098,
                        file_type: 'M4A',
                        id: '5890sfjkdsf-aaaakdf-fbbb618718e',
                        meeting_id: 'gkABCDEbbbbbbbkPuA==',
                        play_url:
                          'https://api.zoom.us/recording/play/ABdkEEEfhlgldfjkglfghlkfdklhsg',
                        recording_end: '2019-08-29T21:55:24Z',
                        recording_start: '2019-08-29T21:54:55Z',
                        recording_type: 'audio_only',
                        status: 'completed',
                      },
                      {
                        download_url:
                          'https://api.zoom.us/recording/download/e2ed-dlkjgdfkgh-kslsdbsjf1a',
                        file_type: 'TIMELINE',
                        meeting_id: 'gkABCDEbbbbbbbkPuA==',
                        recording_end: '2019-08-29T21:55:24Z',
                        recording_start: '2019-08-29T21:54:55Z',
                      },
                    ],
                    share_url: 'https://api.zoom.us/recording/share/abcdkhfdbbfdjbg',
                    start_time: '2019-08-29T21:54:49Z',
                    timezone: 'America/Los_Angeles',
                    topic: 'MyTestPollMeeting',
                    total_size: 47383,
                    type: 2,
                    uuid: 'gkABCDEbbbbbbbkPuA==',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Intersect(
                      [
                        Type.Object({
                          account_id: Type.Optional(
                            Type.String({ description: 'Unique Identifier of the user account.' }),
                          ),
                          duration: Type.Optional(
                            Type.Integer({ description: 'Meeting duration.' }),
                          ),
                          host_id: Type.Optional(
                            Type.String({ description: 'ID of the user set as host of meeting.' }),
                          ),
                          id: Type.Optional(
                            Type.String({
                              description: 'Meeting ID - also known as the meeting number.',
                            }),
                          ),
                          recording_count: Type.Optional(
                            Type.String({
                              description:
                                'Number of recording files returned in the response of this API call.',
                            }),
                          ),
                          start_time: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description: 'The time at which the meeting started.',
                            }),
                          ),
                          topic: Type.Optional(Type.String({ description: 'Meeting topic.' })),
                          total_size: Type.Optional(
                            Type.String({ description: 'Total size of the recording.' }),
                          ),
                          type: Type.Optional(
                            Type.String({
                              description:
                                'Type of the meeting that was recorded.\n\nMeeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
                            }),
                          ),
                          uuid: Type.Optional(
                            Type.String({
                              description:
                                'Unique Meeting Identifier. Each instance of the meeting will have its own UUID.',
                            }),
                          ),
                        }),
                        Type.Object({
                          recording_files: Type.Optional(
                            Type.Array(
                              Type.Object(
                                {
                                  deleted_time: Type.Optional(
                                    Type.String({
                                      description:
                                        'The time at which recording was deleted. Returned in the response only for trash query.',
                                    }),
                                  ),
                                  download_url: Type.Optional(
                                    Type.String({
                                      description:
                                        "The URL using which the recording file can be downloaded. **To access a private or password protected cloud recording of a user in your account, you can use a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the `access_token` query parameter and include this query parameter at the end of the URL as shown in the example.**  \n<br>\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ JWT Token }}`\n\n**Similarly, if the user has installed your OAuth app that contains recording scope(s), you can also use the user's [OAuth access token](https://marketplace.zoom.us/docs/guides/auth/oauth) to download the Cloud Recording.**<br>\n\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ OAuth Access Token }}`\n\n",
                                    }),
                                  ),
                                  file_size: Type.Optional(
                                    Type.Number({ description: 'The recording file size.' }),
                                  ),
                                  file_type: Type.Optional(
                                    Type.String({
                                      description:
                                        'The recording file type. The value of this field could be one of the following:<br>\n`MP4`: Video file of the recording.<br>`M4A` Audio-only file of the recording.<br>`TIMELINE`: Timestamp file of the recording in JSON file format. To get a timeline file, the "Add a timestamp to the recording" setting must be enabled in the [recording settings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-recording#h_3f14c3a4-d16b-4a3c-bbe5-ef7d24500048). The time will display in the host\'s timezone, set on their Zoom profile.\n<br> `TRANSCRIPT`: Transcription file of the recording in VTT format.<br> `CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>`CC`: File containing closed captions of the recording in VTT file format.<br>`CSV`: File containing polling data in csv format.\n\n<br>\n\nA recording file object with file type of either `CC` or `TIMELINE` **does not have** the following properties:<br>\n\t`id`, `status`, `file_size`, `recording_type`, and `play_url`.',
                                    }),
                                  ),
                                  id: Type.Optional(
                                    Type.String({
                                      description:
                                        'The recording file ID. Included in the response of general query.',
                                    }),
                                  ),
                                  meeting_id: Type.Optional(
                                    Type.String({ description: 'The meeting ID. ' }),
                                  ),
                                  play_url: Type.Optional(
                                    Type.String({
                                      description:
                                        'The URL using which a recording file can be played.',
                                    }),
                                  ),
                                  recording_end: Type.Optional(
                                    Type.String({
                                      description:
                                        'The recording end time. Response in general query.',
                                    }),
                                  ),
                                  recording_start: Type.Optional(
                                    Type.String({ description: 'The recording start time.' }),
                                  ),
                                  recording_type: Type.Optional(
                                    Type.String({
                                      description:
                                        'The recording type. The value of this field can be one of the following:<br>`shared_screen_with_speaker_view(CC)`<br>`shared_screen_with_speaker_view`<br>`shared_screen_with_gallery_view`<br>`speaker_view`<br>`gallery_view`<br>`shared_screen`<br>`audio_only`<br>`audio_transcript`<br>`chat_file`<br>`active_speaker`<br>`poll`',
                                    }),
                                  ),
                                  status: Type.Optional(
                                    Type.Literal('completed', {
                                      description: 'The recording status.',
                                    }),
                                  ),
                                },
                                { description: 'Recording file object.' },
                              ),
                              { description: 'List of recording file.' },
                            ),
                          ),
                        }),
                      ],
                      { description: 'The recording meeting object.' },
                    ),
                    Type.Object({
                      download_access_token: Type.Optional(
                        Type.String({
                          description:
                            'JWT token for downloading the meeting recording.\n This is only returned if the `include_fields` query parameter contains `download_access_token`.',
                        }),
                      ),
                    }),
                  ]),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Intersect(
                      [
                        Type.Object({
                          account_id: Type.Optional(
                            Type.String({ description: 'Unique Identifier of the user account.' }),
                          ),
                          duration: Type.Optional(
                            Type.Integer({ description: 'Meeting duration.' }),
                          ),
                          host_id: Type.Optional(
                            Type.String({ description: 'ID of the user set as host of meeting.' }),
                          ),
                          id: Type.Optional(
                            Type.String({
                              description: 'Meeting ID - also known as the meeting number.',
                            }),
                          ),
                          recording_count: Type.Optional(
                            Type.String({
                              description:
                                'Number of recording files returned in the response of this API call.',
                            }),
                          ),
                          start_time: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description: 'The time at which the meeting started.',
                            }),
                          ),
                          topic: Type.Optional(Type.String({ description: 'Meeting topic.' })),
                          total_size: Type.Optional(
                            Type.String({ description: 'Total size of the recording.' }),
                          ),
                          type: Type.Optional(
                            Type.String({
                              description:
                                'Type of the meeting that was recorded.\n\nMeeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
                            }),
                          ),
                          uuid: Type.Optional(
                            Type.String({
                              description:
                                'Unique Meeting Identifier. Each instance of the meeting will have its own UUID.',
                            }),
                          ),
                        }),
                        Type.Object({
                          recording_files: Type.Optional(
                            Type.Array(
                              Type.Object(
                                {
                                  deleted_time: Type.Optional(
                                    Type.String({
                                      description:
                                        'The time at which recording was deleted. Returned in the response only for trash query.',
                                    }),
                                  ),
                                  download_url: Type.Optional(
                                    Type.String({
                                      description:
                                        "The URL using which the recording file can be downloaded. **To access a private or password protected cloud recording of a user in your account, you can use a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the `access_token` query parameter and include this query parameter at the end of the URL as shown in the example.**  \n<br>\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ JWT Token }}`\n\n**Similarly, if the user has installed your OAuth app that contains recording scope(s), you can also use the user's [OAuth access token](https://marketplace.zoom.us/docs/guides/auth/oauth) to download the Cloud Recording.**<br>\n\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ OAuth Access Token }}`\n\n",
                                    }),
                                  ),
                                  file_size: Type.Optional(
                                    Type.Number({ description: 'The recording file size.' }),
                                  ),
                                  file_type: Type.Optional(
                                    Type.String({
                                      description:
                                        'The recording file type. The value of this field could be one of the following:<br>\n`MP4`: Video file of the recording.<br>`M4A` Audio-only file of the recording.<br>`TIMELINE`: Timestamp file of the recording in JSON file format. To get a timeline file, the "Add a timestamp to the recording" setting must be enabled in the [recording settings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-recording#h_3f14c3a4-d16b-4a3c-bbe5-ef7d24500048). The time will display in the host\'s timezone, set on their Zoom profile.\n<br> `TRANSCRIPT`: Transcription file of the recording in VTT format.<br> `CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>`CC`: File containing closed captions of the recording in VTT file format.<br>`CSV`: File containing polling data in csv format.\n\n<br>\n\nA recording file object with file type of either `CC` or `TIMELINE` **does not have** the following properties:<br>\n\t`id`, `status`, `file_size`, `recording_type`, and `play_url`.',
                                    }),
                                  ),
                                  id: Type.Optional(
                                    Type.String({
                                      description:
                                        'The recording file ID. Included in the response of general query.',
                                    }),
                                  ),
                                  meeting_id: Type.Optional(
                                    Type.String({ description: 'The meeting ID. ' }),
                                  ),
                                  play_url: Type.Optional(
                                    Type.String({
                                      description:
                                        'The URL using which a recording file can be played.',
                                    }),
                                  ),
                                  recording_end: Type.Optional(
                                    Type.String({
                                      description:
                                        'The recording end time. Response in general query.',
                                    }),
                                  ),
                                  recording_start: Type.Optional(
                                    Type.String({ description: 'The recording start time.' }),
                                  ),
                                  recording_type: Type.Optional(
                                    Type.String({
                                      description:
                                        'The recording type. The value of this field can be one of the following:<br>`shared_screen_with_speaker_view(CC)`<br>`shared_screen_with_speaker_view`<br>`shared_screen_with_gallery_view`<br>`speaker_view`<br>`gallery_view`<br>`shared_screen`<br>`audio_only`<br>`audio_transcript`<br>`chat_file`<br>`active_speaker`<br>`poll`',
                                    }),
                                  ),
                                  status: Type.Optional(
                                    Type.Literal('completed', {
                                      description: 'The recording status.',
                                    }),
                                  ),
                                },
                                { description: 'Recording file object.' },
                              ),
                              { description: 'List of recording file.' },
                            ),
                          ),
                        }),
                      ],
                      { description: 'The recording meeting object.' },
                    ),
                    Type.Object({
                      download_access_token: Type.Optional(
                        Type.String({
                          description:
                            'JWT token for downloading the meeting recording.\n This is only returned if the `include_fields` query parameter contains `download_access_token`.',
                        }),
                      ),
                    }),
                  ]),
                ),
              ),
            },
          },
          description:
            '**Error Code:** `200` <br>\nYou do not have the right permissions.\n**HTTP Status Code:** `200`<br>\nRecording object returned.<br>\n',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` <br>\n**Error Code:** `1010`<br>\nUser not found on this account: {accountId}.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\nMeeting recording not found.<br>\n**Error Code:** `1001`<br>\nUser {userId} does not exist or does not belong to this account.<br>\n**Error Code:** `3301`<br>\nThere is no recording for this meeting.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get meeting recordings',
      tags: ['Cloud Recording'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ meetingId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/meetings/:meetingId/recordings',
    describeRoute({
      description:
        "Delete all recording files of a meeting.<br><br>\n\n**Scopes:** `recording:write:admin` `recording:write`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites**:\n* Cloud Recording should be enabled on the user's account.<br>\n",
      operationId: 'recordingDelete',
      responses: {
        '200': { description: '**Error Code:** `200` <br>\nYou do not have the right permission.' },
        '204': { description: '**HTTP Status Code:** `204` <br>\nMeeting recording deleted.' },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\n**Error Code:** `1010`<br>\nUser does not belong to this account: {accountId}.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` <br>\nMeeting recording not found\n**Error Code:** `1001` <br> User {userId} does not exist or does not belong to this account.<br>\n**Error Code:** `3301`<br>There is no recording for this meeting.\n',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Delete meeting recordings',
      tags: ['Cloud Recording'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ meetingId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          action: Type.Optional(
            Type.Union([Type.Literal('trash'), Type.Literal('delete')], { default: 'trash' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/recordings/registrants',
    describeRoute({
      description:
        'Cloud Recordings of past Zoom Meetings can be made [on-demand](https://support.zoom.us/hc/en-us/articles/360000488283-On-demand-Recordings). Users should be [registered](https://marketplace.zoom.us/docs/api-reference/zoom-api/cloud-recording/meetingrecordingregistrantcreate) to view these recordings.\n\nUse this API to list registrants of **On-demand Cloud Recordings** of a past meeting.<br>\n**Scopes:** `recording:read:admin`, `recording:read`.<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n',
      operationId: 'meetingRecordingRegistrants',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    page_count: 0,
                    page_number: 1,
                    page_size: 30,
                    registrants: [
                      {
                        address: 'dsdsfsf st',
                        city: 'Paris',
                        comments: 'Amazing!',
                        country: 'France',
                        create_time: '2019-08-29T23:04:08Z',
                        custom_questions: [],
                        email: 'shriee@somekindofmail.com',
                        first_name: 'Shri',
                        id: 'sskldsbdABBBBBBBB',
                        industry: 'sfsdf',
                        job_title: 'sfsdfsdf',
                        last_name: 'Shree',
                        no_of_employees: '40',
                        org: 'dsadsfsf',
                        phone: '000000',
                        purchasing_time_frame: 'Within a month',
                        role_in_purchase_process: 'Influencer',
                        share_url: 'https://zoom.us/recording/share/IlA1ABCDDJHKNDkkkkkkkTziMw',
                        state: 'astate',
                        status: 'approved',
                        zip: '3555354',
                      },
                    ],
                    total_records: 1,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect(
                    [
                      Type.Object(
                        {
                          next_page_token: Type.Optional(
                            Type.String({
                              description:
                                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                            }),
                          ),
                          page_count: Type.Optional(
                            Type.Integer({
                              description: 'The number of pages returned for the request made.',
                            }),
                          ),
                          page_number: Type.Optional(
                            Type.Integer({
                              description:
                                '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
                              default: 1,
                            }),
                          ),
                          page_size: Type.Optional(
                            Type.Integer({
                              maximum: 300,
                              description: 'The number of records returned with a single API call.',
                              default: 30,
                            }),
                          ),
                          total_records: Type.Optional(
                            Type.Integer({
                              description:
                                'The total number of all the records available across pages.',
                            }),
                          ),
                        },
                        { description: 'Pagination Object.' },
                      ),
                      Type.Object({
                        registrants: Type.Optional(
                          Type.Array(
                            Type.Intersect([
                              Type.Object({ id: Type.Optional(Type.String()) }),
                              Type.Object(
                                {
                                  address: Type.Optional(
                                    Type.String({ description: "Registrant's address." }),
                                  ),
                                  city: Type.Optional(
                                    Type.String({ description: "Registrant's city." }),
                                  ),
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
                                        {
                                          title: Type.Optional(Type.String()),
                                          value: Type.Optional(Type.String()),
                                        },
                                        { description: 'Custom Question.' },
                                      ),
                                      { description: 'Custom questions.' },
                                    ),
                                  ),
                                  email: Type.String({
                                    maxLength: 128,
                                    description: 'A valid email address of the registrant.',
                                  }),
                                  first_name: Type.String({
                                    maxLength: 64,
                                    description: "Registrant's first name.",
                                  }),
                                  industry: Type.Optional(
                                    Type.String({ description: "Registrant's Industry." }),
                                  ),
                                  job_title: Type.Optional(
                                    Type.String({ description: "Registrant's job title." }),
                                  ),
                                  last_name: Type.Optional(
                                    Type.String({
                                      maxLength: 64,
                                      description: "Registrant's last name.",
                                    }),
                                  ),
                                  no_of_employees: Type.Optional(
                                    Type.String({
                                      description:
                                        'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                                    }),
                                  ),
                                  org: Type.Optional(
                                    Type.String({ description: "Registrant's Organization." }),
                                  ),
                                  phone: Type.Optional(
                                    Type.String({ description: "Registrant's Phone number." }),
                                  ),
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
                                  state: Type.Optional(
                                    Type.String({ description: "Registrant's State/Province." }),
                                  ),
                                  zip: Type.Optional(
                                    Type.String({ description: "Registrant's Zip/Postal Code." }),
                                  ),
                                },
                                { description: 'Registrant base object.' },
                              ),
                            ]),
                            { description: 'List of Registrant objects' },
                          ),
                        ),
                      }),
                    ],
                    { description: 'List of Recording Registration' },
                  ),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect(
                    [
                      Type.Object(
                        {
                          next_page_token: Type.Optional(
                            Type.String({
                              description:
                                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                            }),
                          ),
                          page_count: Type.Optional(
                            Type.Integer({
                              description: 'The number of pages returned for the request made.',
                            }),
                          ),
                          page_number: Type.Optional(
                            Type.Integer({
                              description:
                                '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
                              default: 1,
                            }),
                          ),
                          page_size: Type.Optional(
                            Type.Integer({
                              maximum: 300,
                              description: 'The number of records returned with a single API call.',
                              default: 30,
                            }),
                          ),
                          total_records: Type.Optional(
                            Type.Integer({
                              description:
                                'The total number of all the records available across pages.',
                            }),
                          ),
                        },
                        { description: 'Pagination Object.' },
                      ),
                      Type.Object({
                        registrants: Type.Optional(
                          Type.Array(
                            Type.Intersect([
                              Type.Object({ id: Type.Optional(Type.String()) }),
                              Type.Object(
                                {
                                  address: Type.Optional(
                                    Type.String({ description: "Registrant's address." }),
                                  ),
                                  city: Type.Optional(
                                    Type.String({ description: "Registrant's city." }),
                                  ),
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
                                        {
                                          title: Type.Optional(Type.String()),
                                          value: Type.Optional(Type.String()),
                                        },
                                        { description: 'Custom Question.' },
                                      ),
                                      { description: 'Custom questions.' },
                                    ),
                                  ),
                                  email: Type.String({
                                    maxLength: 128,
                                    description: 'A valid email address of the registrant.',
                                  }),
                                  first_name: Type.String({
                                    maxLength: 64,
                                    description: "Registrant's first name.",
                                  }),
                                  industry: Type.Optional(
                                    Type.String({ description: "Registrant's Industry." }),
                                  ),
                                  job_title: Type.Optional(
                                    Type.String({ description: "Registrant's job title." }),
                                  ),
                                  last_name: Type.Optional(
                                    Type.String({
                                      maxLength: 64,
                                      description: "Registrant's last name.",
                                    }),
                                  ),
                                  no_of_employees: Type.Optional(
                                    Type.String({
                                      description:
                                        'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                                    }),
                                  ),
                                  org: Type.Optional(
                                    Type.String({ description: "Registrant's Organization." }),
                                  ),
                                  phone: Type.Optional(
                                    Type.String({ description: "Registrant's Phone number." }),
                                  ),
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
                                  state: Type.Optional(
                                    Type.String({ description: "Registrant's State/Province." }),
                                  ),
                                  zip: Type.Optional(
                                    Type.String({ description: "Registrant's Zip/Postal Code." }),
                                  ),
                                },
                                { description: 'Registrant base object.' },
                              ),
                            ]),
                            { description: 'List of Registrant objects' },
                          ),
                        ),
                      }),
                    ],
                    { description: 'List of Recording Registration' },
                  ),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nRegistrants returned.',
        },
        '404': { description: '**HTTP Status Code:** `404`<br>\nMeeting recording not found.' },
      },
      security: [{ OAuth: [] }],
      summary: 'List recording registrants',
      tags: ['Cloud Recording'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          status: Type.Optional(
            Type.Union(
              [Type.Literal('pending'), Type.Literal('approved'), Type.Literal('denied')],
              { default: 'approved' },
            ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/meetings/:meetingId/recordings/registrants',
    describeRoute({
      description:
        'Cloud Recordings of past Zoom Meetings can be made [on-demand](https://support.zoom.us/hc/en-us/articles/360000488283-On-demand-Recordings). Users should be [registered](https://marketplace.zoom.us/docs/api-reference/zoom-api/cloud-recording/meetingrecordingregistrantcreate) to view these recordings.\n\nUse this API to register a user to gain access to **On-demand Cloud Recordings** of a past meeting.<br>\n**Scopes:** `recording:write:admin`, `recording:write`.<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
      operationId: 'meetingRecordingRegistrantCreate',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    id: 12345666,
                    registrant_id: 'veniamKIW1Sonseq',
                    share_url: 'https://zoom.us/recording/share/IpAAABBBBBBA1aqqkzFFgiJ2jpR',
                    topic: 'cupidatat dolore quis minim aliquip',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(
                      Type.Integer({
                        description:
                          '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                      }),
                    ),
                    registrant_id: Type.Optional(Type.String({ description: 'Registrant ID' })),
                    share_url: Type.Optional(
                      Type.String({
                        description:
                          'Share URL for the on-demand recording. This includes the “tk” token for the registrant. This is similar to the token that Zoom returns in the URL response to join a registered meeting, for example: `url?tk=xxxx`. Except while the meeting registration token can be used to join the meeting, this token can only be used to watch the recording.',
                      }),
                    ),
                    topic: Type.Optional(Type.String({ description: 'Meeting Topic' })),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(
                      Type.Integer({
                        description:
                          '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                      }),
                    ),
                    registrant_id: Type.Optional(Type.String({ description: 'Registrant ID' })),
                    share_url: Type.Optional(
                      Type.String({
                        description:
                          'Share URL for the on-demand recording. This includes the “tk” token for the registrant. This is similar to the token that Zoom returns in the URL response to join a registered meeting, for example: `url?tk=xxxx`. Except while the meeting registration token can be used to join the meeting, this token can only be used to watch the recording.',
                      }),
                    ),
                    topic: Type.Optional(Type.String({ description: 'Meeting Topic' })),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `201` <br>\nRegistration submitted.',
        },
        '404': { description: '**HTTP Status Code:** `404` <br>\nMeeting recording not found' },
      },
      security: [{ OAuth: [] }],
      summary: 'Create a recording registrant',
      tags: ['Cloud Recording'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    validator(
      'form',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/recordings/registrants/questions',
    describeRoute({
      description:
        'For [on-demand](https://support.zoom.us/hc/en-us/articles/360000488283-On-demand-Recordings) meeting recordings, you can include fields with questions that will be shown to registrants when they register to view the recording.\n\nUse this API to retrieve a list of questions that are displayed for users to complete when registering to view the recording of a specific meeting.<br>\n**Scopes:** `recording:read:admin`, `recording:read`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n',
      operationId: 'recordingRegistrantsQuestionsGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    custom_questions: [
                      {
                        answers: ['Yes', 'No'],
                        required: false,
                        title: 'Would you like us to contact you for a survey?',
                        type: 'multiple',
                      },
                    ],
                    questions: [{ field_name: 'address', required: false }],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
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
                            title: Type.Optional(
                              Type.String({ description: 'Title of the question.' }),
                            ),
                            type: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('short'),
                                  Type.Literal('single'),
                                  Type.Literal('multiple'),
                                ],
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
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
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
                            title: Type.Optional(
                              Type.String({ description: 'Title of the question.' }),
                            ),
                            type: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('short'),
                                  Type.Literal('single'),
                                  Type.Literal('multiple'),
                                ],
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
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200`<br>\nRecording Registrant Question object returned.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\nMeeting recording or registrant not found.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get registration questions',
      tags: ['Cloud Recording'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ meetingId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/meetings/:meetingId/recordings/registrants/questions',
    describeRoute({
      description:
        'For [on-demand](https://support.zoom.us/hc/en-us/articles/360000488283-On-demand-Recordings) meeting recordings, you can include fields with questions that will be shown to registrants when they register to view the recording.\n\nUse this API to update registration questions that are to be answered by users while registering to view a recording.<br>\n**Scopes:** `recording:write:admin`, `recording:write`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n',
      operationId: 'recordingRegistrantQuestionUpdate',
      responses: {
        '204': {
          description: '**HTTP Status Code:** `200`<br>\nRecording Registrant Questions Updated',
        },
        '404': {
          description: '**HTTP Status Code:** `404`<br>\nMeeting recording or Registrant not found',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Update registration questions',
      tags: ['Cloud Recording'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ meetingId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    validator(
      'form',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/meetings/:meetingId/recordings/registrants/status',
    describeRoute({
      description:
        "A registrant can either be approved or denied from viewing the [on-demand](https://support.zoom.us/hc/en-us/articles/360000488283-On-demand-Recordings) recording. \nUse this API to update a registrant's status.\n\n**Scopes:** `recording:write:admin`, `recording:write`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n",
      operationId: 'meetingRecordingRegistrantStatus',
      responses: {
        '204': { description: '**HTTP Status Code:** `204`<br>\nRegistrant status updated.' },
        '404': {
          description: '**HTTP Status Code:** `404`<br>\nMeeting recording or Registrant not found',
        },
      },
      security: [{ OAuth: [] }],
      summary: "Update registrant's status",
      tags: ['Cloud Recording'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    validator(
      'form',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/recordings/settings',
    describeRoute({
      description:
        "Retrieve settings applied to a meeting's [Cloud Recording](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-Recording).<br><br>\n**Scopes**: `recording:read:admin` `recording:read`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light` <br>",
      operationId: 'recordingSettingUpdate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    approval_type: 1,
                    authentication_domains: 'ccc.com',
                    authentication_option: 'abc',
                    on_demand: false,
                    password: 'dAbyzK1',
                    recording_authentication: true,
                    send_email_to_host: true,
                    share_recording: 'none',
                    show_social_share_buttons: true,
                    viewer_download: false,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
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
                        description:
                          'Determine whether registration  isrequired to view the recording.',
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
                      Type.Union(
                        [
                          Type.Literal('publicly'),
                          Type.Literal('internally'),
                          Type.Literal('none'),
                        ],
                        { description: 'Determine how the meeting recording is shared.' },
                      ),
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
                        description:
                          'Determine whether a viewer can download the recording file or not.',
                      }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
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
                        description:
                          'Determine whether registration  isrequired to view the recording.',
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
                      Type.Union(
                        [
                          Type.Literal('publicly'),
                          Type.Literal('internally'),
                          Type.Literal('none'),
                        ],
                        { description: 'Determine how the meeting recording is shared.' },
                      ),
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
                        description:
                          'Determine whether a viewer can download the recording file or not.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200` <br>\nMeeting recording settings returned',
        },
        '404': { description: '**HTTP Status Code:** `404` <br>\nMeeting recording not found.' },
      },
      security: [{ OAuth: [] }],
      summary: 'Get meeting recording settings',
      tags: ['Cloud Recording'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ meetingId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/meetings/:meetingId/recordings/settings',
    describeRoute({
      description:
        "Update settings applied to a meeting's [Cloud Recording](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-Recording)<br><br>\n**Scopes**: `recording:write:admin` `recording:write`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light` <br>",
      operationId: 'recordingSettingsUpdate',
      responses: {
        '204': {
          description: "**HTTP Status Code:** `204` <br>\nMeeting recording setting's updated",
        },
        '404': { description: '**HTTP Status Code:** `404` <br>\nMeeting recording not found. ' },
      },
      security: [{ OAuth: [] }],
      summary: 'Update meeting recording settings',
      tags: ['Cloud Recording'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ meetingId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
            Type.Union(
              [Type.Literal('publicly'), Type.Literal('internally'), Type.Literal('none')],
              { description: 'Determine how the meeting recording is shared.' },
            ),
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
    ),
    validator(
      'form',
      toStandardSchemaV1(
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
            Type.Union(
              [Type.Literal('publicly'), Type.Literal('internally'), Type.Literal('none')],
              { description: 'Determine how the meeting recording is shared.' },
            ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/meetings/:meetingId/recordings/status',
    describeRoute({
      description:
        'Zoom allows users to recover recordings from trash for up to 30 days from the deletion date. Use this API to recover all deleted [Cloud Recordings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-Recording) of a specific meeting.<br><br>\n**Scopes**: `recording:write:admin` `recording:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites**:<br>\n* A Pro user with Cloud Recording enabled.',
      operationId: 'recordingStatusUpdate',
      responses: {
        '200': { description: '**Error Code:** `200`<br>\nYou do not have the right permissions.' },
        '204': {
          description:
            '**HTTP Status Code:** `204` <br>\nDeleted recordings of the meeting recovered.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` <br>\n**Error Code:** `1010`<br>\nUser does not belong to this account: {accountId}.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` <br>\nMeeting recording not found.<br> **Error Code:** `1001`<br>  User does not exist: {userId}.<br>\n**Error Code:** `3301`<br>There is no recording for this meeting.\n\n\n\n',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Recover meeting recordings',
      tags: ['Cloud Recording'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ meetingId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ action: Type.Optional(Type.Literal('recover')) })),
    ),
    validator(
      'form',
      toStandardSchemaV1(Type.Object({ action: Type.Optional(Type.Literal('recover')) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/meetings/:meetingId/recordings/:recordingId',
    describeRoute({
      description:
        'Delete a sprecific recording file from a meeting.<br><br>\n**Scopes**: `recording:write:admin` `recording:write`<br>\n <br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'recordingDeleteOne',
      responses: {
        '200': { description: '**Error Code:** `200`<br>\nYou do not have the right permissions.' },
        '204': { description: '**HTTP Status Code:** `204` <br>\nMeeting recording file deleted.' },
        '400': {
          description:
            '**HTTP Status Code:** `400` <br> **Error Code:** `1010` <br>\nUser does not belong to this account: {accountId}.<br> \n**Error Code:** `3303` <br>\nYou can not delete an uncompleted meeting.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` <br>\nMeeting recording file not found<br>\n**Error Code:** `1001` <br>\nUser {userId} does not exist or does not belong to this account.<br>\n**Error Code:** `3301` <br> There is no recording for this meeting.\n',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Delete a meeting recording file',
      tags: ['Cloud Recording'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ meetingId: Type.String(), recordingId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          action: Type.Optional(
            Type.Union([Type.Literal('trash'), Type.Literal('delete')], { default: 'trash' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/meetings/:meetingId/recordings/:recordingId/status',
    describeRoute({
      description:
        'Zoom allows users to recover recordings from trash for up to 30 days from the deletion date. Use this API to recover a single recording file from the meeting.<br>\n**Scopes:** `recording:write:admin` `recording:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n',
      operationId: 'recordingStatusUpdateOne',
      responses: {
        '204': { description: '**HTTP Status Code:** `204` <br> Meeting recording recovered.\n\n' },
        '400': {
          description:
            '**HTTP Status Code:** `400` <br>\n**Error Code:** `1010` <br>\nUser does not belong to this account: {accountId}.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` <br>Meeting recording not found.<br>\n**Error Code:** `1001` <br> User {userId} does not exist or does not belong to this account.<br>\n**Error Code:** `3301`There is no recording for this meeting.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Recover a single recording',
      tags: ['Cloud Recording'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ meetingId: Type.String(), recordingId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ action: Type.Optional(Type.Literal('recover')) })),
    ),
    validator(
      'form',
      toStandardSchemaV1(Type.Object({ action: Type.Optional(Type.Literal('recover')) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/registrants',
    describeRoute({
      description:
        'A host or a user with admin permission can require [registration for a Zoom meeting](https://support.zoom.us/hc/en-us/articles/211579443-Registration-for-Meetings). Use this API to list users that have registered for a meeting.<br><br>\n**Scopes**: `meeting:read:admin` `meeting:read`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'meetingRegistrants',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    page_count: 1,
                    page_number: 1,
                    page_size: 1,
                    registrants: [
                      {
                        address: '11111 Awesome St',
                        city: 'Paris',
                        comments: 'Love using Zoom APIs',
                        country: 'France',
                        create_time: '2012-04-14T16:55:30.231Z',
                        custom_questions: [
                          { title: 'Did you enjoy the registration process?', value: 'Yes, alot.' },
                          {
                            title: 'Would you like to register for our next meeting?',
                            value: 'Absolutely.',
                          },
                        ],
                        email: 'somemeail@emailprovider.com',
                        first_name: 'Tim',
                        id: 'zjkfsdfjdfhg',
                        industry: 'Tech',
                        job_title: 'Developer',
                        join_url: 'https://success.zoom.us/j/0000000000000',
                        last_name: 'S.',
                        no_of_employees: '1-20',
                        org: 'Growth',
                        phone: '00000',
                        purchasing_time_frame: 'Within a month',
                        role_in_purchase_process: 'Not involved',
                        state: 'Ile-de-France',
                        status: 'approved',
                        zip: '11000',
                      },
                    ],
                    total_records: 1,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect(
                    [
                      Type.Object(
                        {
                          next_page_token: Type.Optional(
                            Type.String({
                              description:
                                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                            }),
                          ),
                          page_count: Type.Optional(
                            Type.Integer({
                              description: 'The number of pages returned for the request made.',
                            }),
                          ),
                          page_number: Type.Optional(
                            Type.Integer({
                              description:
                                '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
                              default: 1,
                            }),
                          ),
                          page_size: Type.Optional(
                            Type.Integer({
                              maximum: 300,
                              description: 'The number of records returned with a single API call.',
                              default: 30,
                            }),
                          ),
                          total_records: Type.Optional(
                            Type.Integer({
                              description:
                                'The total number of all the records available across pages.',
                            }),
                          ),
                        },
                        { description: 'Pagination Object.' },
                      ),
                      Type.Object({
                        registrants: Type.Optional(
                          Type.Array(
                            Type.Intersect([
                              Type.Object({
                                id: Type.Optional(Type.String({ description: 'Registrant ID.' })),
                              }),
                              Type.Object(
                                {
                                  address: Type.Optional(
                                    Type.String({ description: "Registrant's address." }),
                                  ),
                                  city: Type.Optional(
                                    Type.String({ description: "Registrant's city." }),
                                  ),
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
                                        {
                                          title: Type.Optional(Type.String()),
                                          value: Type.Optional(Type.String()),
                                        },
                                        { description: 'Custom Question.' },
                                      ),
                                      { description: 'Custom questions.' },
                                    ),
                                  ),
                                  email: Type.String({
                                    maxLength: 128,
                                    description: 'A valid email address of the registrant.',
                                  }),
                                  first_name: Type.String({
                                    maxLength: 64,
                                    description: "Registrant's first name.",
                                  }),
                                  industry: Type.Optional(
                                    Type.String({ description: "Registrant's Industry." }),
                                  ),
                                  job_title: Type.Optional(
                                    Type.String({ description: "Registrant's job title." }),
                                  ),
                                  last_name: Type.Optional(
                                    Type.String({
                                      maxLength: 64,
                                      description: "Registrant's last name.",
                                    }),
                                  ),
                                  no_of_employees: Type.Optional(
                                    Type.String({
                                      description:
                                        'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                                    }),
                                  ),
                                  org: Type.Optional(
                                    Type.String({ description: "Registrant's Organization." }),
                                  ),
                                  phone: Type.Optional(
                                    Type.String({ description: "Registrant's Phone number." }),
                                  ),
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
                                  state: Type.Optional(
                                    Type.String({ description: "Registrant's State/Province." }),
                                  ),
                                  zip: Type.Optional(
                                    Type.String({ description: "Registrant's Zip/Postal Code." }),
                                  ),
                                },
                                { description: 'Registrant base object.' },
                              ),
                              Type.Object({
                                create_time: Type.Optional(
                                  Type.String({
                                    format: 'date-time',
                                    description: 'The time at which the registrant registered.',
                                  }),
                                ),
                                join_url: Type.Optional(
                                  Type.String({
                                    description:
                                      'The URL using which an approved registrant can join the webinar.',
                                  }),
                                ),
                                status: Type.Optional(
                                  Type.String({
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
                    { description: 'List of users.' },
                  ),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect(
                    [
                      Type.Object(
                        {
                          next_page_token: Type.Optional(
                            Type.String({
                              description:
                                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                            }),
                          ),
                          page_count: Type.Optional(
                            Type.Integer({
                              description: 'The number of pages returned for the request made.',
                            }),
                          ),
                          page_number: Type.Optional(
                            Type.Integer({
                              description:
                                '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
                              default: 1,
                            }),
                          ),
                          page_size: Type.Optional(
                            Type.Integer({
                              maximum: 300,
                              description: 'The number of records returned with a single API call.',
                              default: 30,
                            }),
                          ),
                          total_records: Type.Optional(
                            Type.Integer({
                              description:
                                'The total number of all the records available across pages.',
                            }),
                          ),
                        },
                        { description: 'Pagination Object.' },
                      ),
                      Type.Object({
                        registrants: Type.Optional(
                          Type.Array(
                            Type.Intersect([
                              Type.Object({
                                id: Type.Optional(Type.String({ description: 'Registrant ID.' })),
                              }),
                              Type.Object(
                                {
                                  address: Type.Optional(
                                    Type.String({ description: "Registrant's address." }),
                                  ),
                                  city: Type.Optional(
                                    Type.String({ description: "Registrant's city." }),
                                  ),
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
                                        {
                                          title: Type.Optional(Type.String()),
                                          value: Type.Optional(Type.String()),
                                        },
                                        { description: 'Custom Question.' },
                                      ),
                                      { description: 'Custom questions.' },
                                    ),
                                  ),
                                  email: Type.String({
                                    maxLength: 128,
                                    description: 'A valid email address of the registrant.',
                                  }),
                                  first_name: Type.String({
                                    maxLength: 64,
                                    description: "Registrant's first name.",
                                  }),
                                  industry: Type.Optional(
                                    Type.String({ description: "Registrant's Industry." }),
                                  ),
                                  job_title: Type.Optional(
                                    Type.String({ description: "Registrant's job title." }),
                                  ),
                                  last_name: Type.Optional(
                                    Type.String({
                                      maxLength: 64,
                                      description: "Registrant's last name.",
                                    }),
                                  ),
                                  no_of_employees: Type.Optional(
                                    Type.String({
                                      description:
                                        'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                                    }),
                                  ),
                                  org: Type.Optional(
                                    Type.String({ description: "Registrant's Organization." }),
                                  ),
                                  phone: Type.Optional(
                                    Type.String({ description: "Registrant's Phone number." }),
                                  ),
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
                                  state: Type.Optional(
                                    Type.String({ description: "Registrant's State/Province." }),
                                  ),
                                  zip: Type.Optional(
                                    Type.String({ description: "Registrant's Zip/Postal Code." }),
                                  ),
                                },
                                { description: 'Registrant base object.' },
                              ),
                              Type.Object({
                                create_time: Type.Optional(
                                  Type.String({
                                    format: 'date-time',
                                    description: 'The time at which the registrant registered.',
                                  }),
                                ),
                                join_url: Type.Optional(
                                  Type.String({
                                    description:
                                      'The URL using which an approved registrant can join the webinar.',
                                  }),
                                ),
                                status: Type.Optional(
                                  Type.String({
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
                    { description: 'List of users.' },
                  ),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nSuccessfully listedd meeting registrants.',
        },
        '300': {
          description:
            '**Error Code:** `300`<br>\nMeeting {meetingId} is not found or has expired.<br>\nThis meeting has not set registration as required: {meetingId}.\n',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\n**Error Code:** `1010`<br>\nUser does not belong to this account: {accountId}.<br>\n**Error Code:** `3003`<br>\nYou are not the meeting host.<br>\n**Error Code:** `3000`<br>\nCannot access meeting info.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\nMeeting not found.<br>\n**Error Code:** `1001`<br>\nMeeting host does not exist: {userId}.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'List meeting registrants',
      tags: ['Meetings'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          occurrence_id: Type.Optional(Type.String()),
          status: Type.Optional(
            Type.Union(
              [Type.Literal('pending'), Type.Literal('approved'), Type.Literal('denied')],
              { default: 'approved' },
            ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/meetings/:meetingId/registrants',
    describeRoute({
      description:
        'Register a participant for a meeting.<br><br> Note that there is a maximum limit of 4999 registrants per meeting and users will see an error if the capacity has reached.\n\n**Prerequisite:**<br>\n* Host user type must be "Licensed".\n\n**Scopes:** `meeting:write:admin` `meeting:write`\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'meetingRegistrantCreate',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    id: 85746065,
                    join_url: 'amet',
                    registrant_id: 'a',
                    start_time: 'culpa mollit',
                    topic: 'reprehenderit ea ut ex Excepteur',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(
                      Type.Integer({
                        description:
                          '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                      }),
                    ),
                    join_url: Type.Optional(
                      Type.String({
                        description:
                          'Unique URL for this registrant to join the meeting. This URL should only be shared with the registrant for whom the API request was made.\nIf the meeting was [created](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meetingcreate) with manual approval type (`approval_type`: 1), the join URL will not be returned in the response.',
                      }),
                    ),
                    registrant_id: Type.Optional(
                      Type.String({ description: 'Unique identifier of the registrant.' }),
                    ),
                    start_time: Type.Optional(
                      Type.String({ description: 'The start time for the meeting.' }),
                    ),
                    topic: Type.Optional(Type.String({ description: 'Topic of the meeting.' })),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(
                      Type.Integer({
                        description:
                          '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                      }),
                    ),
                    join_url: Type.Optional(
                      Type.String({
                        description:
                          'Unique URL for this registrant to join the meeting. This URL should only be shared with the registrant for whom the API request was made.\nIf the meeting was [created](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meetingcreate) with manual approval type (`approval_type`: 1), the join URL will not be returned in the response.',
                      }),
                    ),
                    registrant_id: Type.Optional(
                      Type.String({ description: 'Unique identifier of the registrant.' }),
                    ),
                    start_time: Type.Optional(
                      Type.String({ description: 'The start time for the meeting.' }),
                    ),
                    topic: Type.Optional(Type.String({ description: 'Topic of the meeting.' })),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `201`<br>\nRegistration created.',
        },
        '300': {
          description:
            '**Error Code:** `300`<br>\nMeeting {meetingId} is not found or has expired.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\n**Error Code:** `1010`<br>\nUser does not belong to this account: {accountId}.<br>\n**Error Code:** `3003`<br>\nYou are not the meeting host.<br>\n**Error Code:** `3043`<br>\nMeeting has reached maximum attendee capacity.<br>\n**Error Code:** `3000`<br>\nCannot access meeting info.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\nMeeting not found.<br>\n**Error Code:** `1001`<br>\nMeeting host does not exist: {userId}.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Add meeting registrant',
      tags: ['Meetings'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ occurrence_ids: Type.Optional(Type.String()) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    validator(
      'form',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/registrants/questions',
    describeRoute({
      description:
        'List registration questions that will be displayed to users while [registering for a meeting](https://support.zoom.us/hc/en-us/articles/211579443-Registration-for-Meetings).<br>\n\n**Scopes:** `meeting:read`, `meeting:read:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
      operationId: 'meetingRegistrantsQuestionsGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    custom_questions: [
                      { required: false, title: 'How long have you been working?', type: 'short' },
                    ],
                    questions: [{ field_name: 'address', required: true }],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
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
                            title: Type.Optional(
                              Type.String({ description: 'Title of the custom question.' }),
                            ),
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
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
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
                            title: Type.Optional(
                              Type.String({ description: 'Title of the custom question.' }),
                            ),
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
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200`<br>\nMeeting Registrant Question object returned',
        },
        '404': { description: '**HTTP Status Code:** `404`<br>\nMeeting not found' },
      },
      security: [{ OAuth: [] }],
      summary: 'List registration questions ',
      tags: ['Meetings'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/meetings/:meetingId/registrants/questions',
    describeRoute({
      description:
        'Update registration questions that will be displayed to users while [registering for a meeting](https://support.zoom.us/hc/en-us/articles/211579443-Registration-for-Meetings).<br><br>\n**Scopes:** `meeting:write`, `meeting:write:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n \n\n',
      operationId: 'meetingRegistrantQuestionUpdate',
      responses: {
        '204': {
          description: '**HTTP Status Code:** `204`<br>\nMeeting Registrant Questions Updated',
        },
        '404': { description: '**HTTP Status Code:** `404`<br>\nMeeting not found.' },
      },
      security: [{ OAuth: [] }],
      summary: 'Update registration questions',
      tags: ['Meetings'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
                  title: Type.Optional(
                    Type.String({ description: 'Title of the custom question.' }),
                  ),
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
    ),
    validator(
      'form',
      toStandardSchemaV1(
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
                  title: Type.Optional(
                    Type.String({ description: 'Title of the custom question.' }),
                  ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/meetings/:meetingId/registrants/status',
    describeRoute({
      description:
        "Update a meeting registrant's status by either approving, cancelling or denying a registrant from joining the meeting.<br><br>\n**Scopes:** `meeting:write:admin` `meeting:write`\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`",
      operationId: 'meetingRegistrantStatus',
      responses: {
        '204': { description: '**HTTP Status Code:** `204`<br>\nRegistrant status updated.' },
        '300': {
          description:
            '**Error Code:** `300`<br>\nThis meeting has not set registration as required:{meetingId}.',
        },
        '400': {
          description:
            "**HTTP Status Code:** `400`<br>\n**Error Code:** `1010`<br>\nUser does not belong to this account: {accountId}.<br>\n**Error Code:** `3000`<br>\nCannot access meeting information.<br>\n**Error Code:** `3003`<br>\nYou're not the meeting host.\n\n",
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\nMeeting or registrant not found.\n**Error Code:** `1001`<br>\nUser does not exist: {userId}.<br>\n',
        },
      },
      security: [{ OAuth: [] }],
      summary: "Update registrant's status",
      tags: ['Meetings'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ occurrence_id: Type.Optional(Type.String()) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
              Type.Object({
                email: Type.Optional(Type.String()),
                id: Type.Optional(Type.String()),
              }),
              { description: 'List of registrants.' },
            ),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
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
              Type.Object({
                email: Type.Optional(Type.String()),
                id: Type.Optional(Type.String()),
              }),
              { description: 'List of registrants.' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/meetings/:meetingId/registrants/:registrantId',
    describeRoute({
      description:
        'Delete a meeting registrant.<br><br>\n**Scopes**: `meeting:write:admin` `meeting:write`<br>\n <br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'meetingregistrantdelete',
      responses: {
        '204': { description: '**HTTP status code:** `204` <br>\nOK' },
        '400': {
          description:
            '**HTTP status code:** `400` <br>\nBad Request<br>\n\n**Error code:** `200`<br>\nOnly available for paid users: {0}.<br>\n\n**Error code:** `300`<br>\nThe value that you entered for the Registrant ID field is invalid. Enter a valid value and try again.<br>\n\n**Error code:** `404` <br>\nRegistration has not been enabled for this meeting: {0}.<br>\n\n**Error code:** `1001` <br>\nUser {userId} does not exist or does not belong to this account.<br>\n\n**Error code:** `3000` <br>\nCannot access webinar info. ***Note:** Zoom throws this error when the meetingId is a webinarId.*<br>\nRegistrant {0} was not found.\n\n**Error code:** `3001` <br>\nMeeting does not exist: {0}.',
        },
      },
      summary: 'Delete a meeting registrant',
      tags: ['Meetings'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ occurrence_id: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/meetings/:meetingId/status',
    describeRoute({
      description:
        'Update the status of a meeting.<br><br>\n**Scopes:** `meeting:write:admin` `meeting:write`\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'meetingStatus',
      responses: {
        '204': { description: '**HTTP Status Code:** `204`<br>\nMeeting updated.' },
        '400': {
          description:
            "**HTTP Status Code:** `400`<br>\n**Error Code:** `1010`<br>\nUser does not belong to this account: {accountId}.\n**Error Code:** `3000`<br>\nCannot access meeting info.\n**Error Code:** `3003`<br>\nYou're not the meeting host.\n**Error Code:** `3063`<br>\nCan not end on-premise user's meeting: {meetingId}.",
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\nMeeting not found.<br>\n**Error Code:** `1001`<br>\nMeeting host does not exist: {userId}.\n\n',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Update meeting status',
      tags: ['Meetings'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          action: Type.Optional(
            Type.Union([Type.Literal('end'), Type.Literal('recover')], {
              description:
                '`end` - End a meeting.<br>\n`recover` - [Recover](https://support.zoom.us/hc/en-us/articles/360038297111-Recover-a-deleted-meeting) a deleted meeting.\n',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          action: Type.Optional(
            Type.Union([Type.Literal('end'), Type.Literal('recover')], {
              description:
                '`end` - End a meeting.<br>\n`recover` - [Recover](https://support.zoom.us/hc/en-us/articles/360038297111-Recover-a-deleted-meeting) a deleted meeting.\n',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
