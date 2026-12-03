import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      assistant_id: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Unique identifier of the scheduler who scheduled this meeting on behalf of the host. This field is only returned if you used "schedule_for" option in the [Create a Meeting API request](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meetingcreate).',
                        }),
                      ),
                      host_email: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                        ).annotate({ description: 'Email address of the meeting host.' }),
                      ),
                      host_id: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'ID of the user who is set as host of meeting.',
                        }),
                      ),
                      id: Schema.optionalKey(
                        Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          )
                          .annotate({
                            description:
                              '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                          }),
                      ),
                      uuid: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            "Unique meeting ID. Each meeting instance will generate its own Meeting UUID (i.e., after a meeting ends, a new UUID will be generated for the next instance of the meeting). You can retrieve a list of UUIDs from past meeting instances using [this API](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/pastmeetings) . Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.\n",
                        }),
                      ),
                    }).fields,
                    ...Schema.Struct({
                      agenda: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 2000, {
                            expected: 'a string of at most 2000 characters',
                          }),
                        ).annotate({ description: 'Meeting description' }),
                      ),
                      created_at: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({ description: 'Time of creation. ' }),
                      ),
                      duration: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Meeting duration.',
                        }),
                      ),
                      encrypted_password: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Encrypted passcode for third party endpoints (H323/SIP).',
                        }),
                      ),
                      h323_password: Schema.optionalKey(
                        Schema.String.annotate({ description: 'H.323/SIP room system passcode.' }),
                      ),
                      join_url: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'URL for participants to join the meeting. This URL should only be shared with users that you would like to invite for the meeting.',
                        }),
                      ),
                      occurrences: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            duration: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Duration.',
                              }),
                            ),
                            occurrence_id: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
                              }),
                            ),
                            start_time: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ).annotate({ description: 'Start time.' }),
                            ),
                            status: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Occurrence status.' }),
                            ),
                          }).annotate({
                            description:
                              'Occurence object. This object is only returned for Recurring Webinars.',
                          }),
                        ).annotate({ description: 'Array of occurrence objects.' }),
                      ),
                      password: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Meeting passcode.' }),
                      ),
                      pmi: Schema.optionalKey(
                        Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          )
                          .annotate({
                            description:
                              'Personal Meeting Id. Only used for scheduled meetings and recurring meetings with no fixed time.',
                          }),
                      ),
                      recurrence: Schema.Struct({
                        end_date_time: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({
                            description:
                              'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                          }),
                        ),
                        end_times: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isLessThanOrEqualTo(365),
                        )
                          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
                          .annotate({
                            description:
                              'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
                          }),
                        monthly_day: Schema.Number.check(Schema.isInt())
                          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
                          .annotate({
                            description:
                              "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                          }),
                        monthly_week: Schema.optionalKey(
                          Schema.Literals([-1, 1, 2, 3, 4]).annotate({
                            description:
                              "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                          }),
                        ),
                        monthly_week_day: Schema.optionalKey(
                          Schema.Literals([1, 2, 3, 4, 5, 6, 7]).annotate({
                            description:
                              "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                          }),
                        ),
                        repeat_interval: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description:
                              'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
                          }),
                        ),
                        type: Schema.Literals([1, 2, 3]).annotate({
                          description:
                            'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
                        }),
                        weekly_days: Schema.Literals(['1', '2', '3', '4', '5', '6', '7'])
                          .pipe(Schema.withDecodingDefault(Effect.succeed('1')))
                          .annotate({
                            description:
                              'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
                          }),
                      }).annotate({
                        description:
                          'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
                      }),
                      settings: Schema.Struct({
                        allow_multiple_devices: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                          }),
                        ),
                        alternative_hosts: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
                          }),
                        ),
                        alternative_hosts_email_notification: Schema.Boolean.pipe(
                          Schema.withDecodingDefault(Effect.succeed(true)),
                        ).annotate({
                          description:
                            'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
                        }),
                        approval_type: Schema.Literals([0, 1, 2])
                          .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
                          .annotate({
                            description:
                              'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                          }),
                        approved_or_denied_countries_or_regions: Schema.optionalKey(
                          Schema.Struct({
                            approved_list: Schema.optionalKey(
                              Schema.Array(Schema.String).annotate({
                                description:
                                  'List of countries/regions from where participants can join this meeting. ',
                              }),
                            ),
                            denied_list: Schema.optionalKey(
                              Schema.Array(Schema.String).annotate({
                                description:
                                  'List of countries/regions from where participants can not join this meeting. ',
                              }),
                            ),
                            enable: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                              }),
                            ),
                            method: Schema.optionalKey(
                              Schema.Literals(['approve', 'deny']).annotate({
                                description:
                                  'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                              }),
                            ),
                          }).annotate({
                            description:
                              'Approve or block users from specific regions/countries from joining this meeting. \n',
                          }),
                        ),
                        audio: Schema.Literals(['both', 'telephony', 'voip'])
                          .pipe(Schema.withDecodingDefault(Effect.succeed('both')))
                          .annotate({
                            description:
                              'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
                          }),
                        authentication_domains: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
                          }),
                        ),
                        authentication_exception: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              email: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                                  ),
                                ).annotate({ description: 'Email address of the participant.' }),
                              ),
                              name: Schema.optionalKey(
                                Schema.String.annotate({ description: 'Name of the participant.' }),
                              ),
                            }),
                          ).annotate({
                            description:
                              'The participants added here will receive unique meeting invite links and bypass authentication.',
                          }),
                        ),
                        authentication_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                          }),
                        ),
                        authentication_option: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Meeting authentication option id.',
                          }),
                        ),
                        auto_recording: Schema.Literals(['local', 'cloud', 'none'])
                          .pipe(Schema.withDecodingDefault(Effect.succeed('none')))
                          .annotate({
                            description:
                              'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                          }),
                        breakout_room: Schema.optionalKey(
                          Schema.Struct({
                            enable: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                              }),
                            ),
                            rooms: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  name: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description: 'Name of the breakout room.',
                                    }),
                                  ),
                                  participants: Schema.optionalKey(
                                    Schema.Array(Schema.String).annotate({
                                      description:
                                        'Email addresses of the participants who are to be assigned to the breakout room.',
                                    }),
                                  ),
                                }),
                              ).annotate({ description: 'Create room(s).' }),
                            ),
                          }).annotate({
                            description:
                              'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
                          }),
                        ),
                        close_registration: Schema.Boolean.pipe(
                          Schema.withDecodingDefault(Effect.succeed(false)),
                        ).annotate({ description: 'Close registration after event date' }),
                        cn_meeting: Schema.Boolean.pipe(
                          Schema.withDecodingDefault(Effect.succeed(false)),
                        ).annotate({ description: 'Host meeting in China.' }),
                        contact_email: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Contact email for registration' }),
                        ),
                        contact_name: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Contact name for registration' }),
                        ),
                        custom_keys: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              key: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length <= 64, {
                                    expected: 'a string of at most 64 characters',
                                  }),
                                ).annotate({ description: 'Custom key associated with the user.' }),
                              ),
                              value: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length <= 256, {
                                    expected: 'a string of at most 256 characters',
                                  }),
                                ).annotate({
                                  description: 'Value of the custom key associated with the user.',
                                }),
                              ),
                            }),
                          )
                            .check(Schema.isMaxLength(10))
                            .annotate({
                              description: 'Custom keys and values assigned to the meeting.',
                            }),
                        ),
                        encryption_type: Schema.optionalKey(
                          Schema.Literals(['enhanced_encryption', 'e2ee']).annotate({
                            description:
                              'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                          }),
                        ),
                        enforce_login: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                          }),
                        ),
                        enforce_login_domains: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                          }),
                        ),
                        global_dial_in_countries: Schema.optionalKey(
                          Schema.Array(Schema.String).annotate({
                            description: 'List of global dial-in countries',
                          }),
                        ),
                        global_dial_in_numbers: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              city: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'City of the number, if any. For example, Chicago.',
                                }),
                              ),
                              country: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Country code. For example, BR.',
                                }),
                              ),
                              country_name: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Full name of country. For example, Brazil.',
                                }),
                              ),
                              number: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Phone number. For example, +1 2332357613.',
                                }),
                              ),
                              type: Schema.optionalKey(
                                Schema.Literals(['toll', 'tollfree']).annotate({
                                  description: 'Type of number. ',
                                }),
                              ),
                            }),
                          ).annotate({ description: 'Global Dial-in Countries/Regions' }),
                        ),
                        host_video: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Start video when the host joins the meeting.',
                          }),
                        ),
                        in_meeting: Schema.Boolean.pipe(
                          Schema.withDecodingDefault(Effect.succeed(false)),
                        ).annotate({ description: 'Host meeting in India.' }),
                        jbh_time: Schema.optionalKey(
                          Schema.Literals([0, 5, 10]).annotate({
                            description:
                              'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
                          }),
                        ),
                        join_before_host: Schema.Boolean.pipe(
                          Schema.withDecodingDefault(Effect.succeed(false)),
                        ).annotate({
                          description:
                            'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
                        }),
                        language_interpretation: Schema.optionalKey(
                          Schema.Struct({
                            enable: Schema.optionalKey(Schema.Boolean),
                            interpreters: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  email: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                                      ),
                                    ).annotate({
                                      description: 'Email address of the interpreter.',
                                    }),
                                  ),
                                  languages: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                                    }),
                                  ),
                                }),
                              ).annotate({
                                description: 'Information associated with the interpreter.',
                              }),
                            ),
                          }),
                        ),
                        meeting_authentication: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: '`true`- Only authenticated users can join meetings.',
                          }),
                        ),
                        mute_upon_entry: Schema.Boolean.pipe(
                          Schema.withDecodingDefault(Effect.succeed(false)),
                        ).annotate({ description: 'Mute participants upon entry.' }),
                        participant_video: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Start video when participants join the meeting.',
                          }),
                        ),
                        registrants_confirmation_email: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Send confirmation email to registrants upon successful registration.',
                          }),
                        ),
                        registrants_email_notification: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                          }),
                        ),
                        registration_type: Schema.Literals([1, 2, 3])
                          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
                          .annotate({
                            description:
                              'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
                          }),
                        show_share_button: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                          }),
                        ),
                        use_pmi: Schema.Boolean.pipe(
                          Schema.withDecodingDefault(Effect.succeed(false)),
                        ).annotate({
                          description:
                            'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
                        }),
                        waiting_room: Schema.Boolean.pipe(
                          Schema.withDecodingDefault(Effect.succeed(false)),
                        ).annotate({ description: 'Enable waiting room' }),
                        watermark: Schema.Boolean.pipe(
                          Schema.withDecodingDefault(Effect.succeed(false)),
                        ).annotate({ description: 'Add watermark when viewing a shared screen.' }),
                      }).annotate({ description: 'Meeting settings.' }),
                      start_time: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({
                          description:
                            'Meeting start time in GMT/UTC. Start time will not be returned if the meeting is an **instant** meeting. \n',
                        }),
                      ),
                      start_url: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            '<br><aside>The <code>start_url</code> of a Meeting is a URL using which a host or an alternative host can start the Meeting. \n\nThe expiration time for the <code>start_url</code> field listed in the response of [Create a Meeting API](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meetingcreate) is two hours for all regular users. \n\t\nFor users created using the <code>custCreate</code> option via the [Create Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usercreate) API, the expiration time of the <code>start_url</code> field is 90 days.\n\t\nFor security reasons, to retrieve the updated value for the <code>start_url</code> field programmatically (after the expiry time), you must call the [Retrieve a Meeting API](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meeting) and refer to the value of the <code>start_url</code> field in the response.</aside><br>This URL should only be used by the host of the meeting and **should not be shared with anyone other than the host** of the meeting as anyone with this URL will be able to login to the Zoom Client as the host of the meeting.',
                        }),
                      ),
                      status: Schema.optionalKey(
                        Schema.Literals(['waiting', 'started']).annotate({
                          description: 'Meeting status',
                        }),
                      ),
                      timezone: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Timezone to format the meeting start time on the .',
                        }),
                      ),
                      topic: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Meeting topic.' }),
                      ),
                      tracking_fields: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            field: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Label of the tracking field.',
                              }),
                            ),
                            value: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Value for the field.' }),
                            ),
                            visible: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  'Indicates whether the [tracking field](https://support.zoom.us/hc/en-us/articles/115000293426-Scheduling-Tracking-Fields) is visible in the meeting scheduling options in the Zoom Web Portal or not.\n\n`true`: Tracking field is visible. <br>\n\n`false`: Tracking field is not visible to the users when they look at the meeting details in the Zoom Web Portal but the field was used while scheduling this meeting via API. An invisible tracking field can be used by users while scheduling meetings via API only. ',
                              }),
                            ),
                          }),
                        ).annotate({ description: 'Tracking fields' }),
                      ),
                      type: Schema.Literals([1, 2, 3, 8])
                        .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
                        .annotate({
                          description:
                            'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`4` - PMI Meeting<br>\n`8` - Recurring meeting with a fixed time.',
                        }),
                    }).annotate({ description: 'Meeting object.' }).fields,
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      assistant_id: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Unique identifier of the scheduler who scheduled this meeting on behalf of the host. This field is only returned if you used "schedule_for" option in the [Create a Meeting API request](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meetingcreate).',
                        }),
                      ),
                      host_email: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                        ).annotate({ description: 'Email address of the meeting host.' }),
                      ),
                      host_id: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'ID of the user who is set as host of meeting.',
                        }),
                      ),
                      id: Schema.optionalKey(
                        Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          )
                          .annotate({
                            description:
                              '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                          }),
                      ),
                      uuid: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            "Unique meeting ID. Each meeting instance will generate its own Meeting UUID (i.e., after a meeting ends, a new UUID will be generated for the next instance of the meeting). You can retrieve a list of UUIDs from past meeting instances using [this API](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/pastmeetings) . Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.\n",
                        }),
                      ),
                    }).fields,
                    ...Schema.Struct({
                      agenda: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 2000, {
                            expected: 'a string of at most 2000 characters',
                          }),
                        ).annotate({ description: 'Meeting description' }),
                      ),
                      created_at: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({ description: 'Time of creation. ' }),
                      ),
                      duration: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Meeting duration.',
                        }),
                      ),
                      encrypted_password: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Encrypted passcode for third party endpoints (H323/SIP).',
                        }),
                      ),
                      h323_password: Schema.optionalKey(
                        Schema.String.annotate({ description: 'H.323/SIP room system passcode.' }),
                      ),
                      join_url: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'URL for participants to join the meeting. This URL should only be shared with users that you would like to invite for the meeting.',
                        }),
                      ),
                      occurrences: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            duration: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Duration.',
                              }),
                            ),
                            occurrence_id: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
                              }),
                            ),
                            start_time: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ).annotate({ description: 'Start time.' }),
                            ),
                            status: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Occurrence status.' }),
                            ),
                          }).annotate({
                            description:
                              'Occurence object. This object is only returned for Recurring Webinars.',
                          }),
                        ).annotate({ description: 'Array of occurrence objects.' }),
                      ),
                      password: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Meeting passcode.' }),
                      ),
                      pmi: Schema.optionalKey(
                        Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          )
                          .annotate({
                            description:
                              'Personal Meeting Id. Only used for scheduled meetings and recurring meetings with no fixed time.',
                          }),
                      ),
                      recurrence: Schema.Struct({
                        end_date_time: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({
                            description:
                              'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                          }),
                        ),
                        end_times: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isLessThanOrEqualTo(365),
                        )
                          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
                          .annotate({
                            description:
                              'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
                          }),
                        monthly_day: Schema.Number.check(Schema.isInt())
                          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
                          .annotate({
                            description:
                              "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                          }),
                        monthly_week: Schema.optionalKey(
                          Schema.Literals([-1, 1, 2, 3, 4]).annotate({
                            description:
                              "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                          }),
                        ),
                        monthly_week_day: Schema.optionalKey(
                          Schema.Literals([1, 2, 3, 4, 5, 6, 7]).annotate({
                            description:
                              "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                          }),
                        ),
                        repeat_interval: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description:
                              'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
                          }),
                        ),
                        type: Schema.Literals([1, 2, 3]).annotate({
                          description:
                            'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
                        }),
                        weekly_days: Schema.Literals(['1', '2', '3', '4', '5', '6', '7'])
                          .pipe(Schema.withDecodingDefault(Effect.succeed('1')))
                          .annotate({
                            description:
                              'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
                          }),
                      }).annotate({
                        description:
                          'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
                      }),
                      settings: Schema.Struct({
                        allow_multiple_devices: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                          }),
                        ),
                        alternative_hosts: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
                          }),
                        ),
                        alternative_hosts_email_notification: Schema.Boolean.pipe(
                          Schema.withDecodingDefault(Effect.succeed(true)),
                        ).annotate({
                          description:
                            'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
                        }),
                        approval_type: Schema.Literals([0, 1, 2])
                          .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
                          .annotate({
                            description:
                              'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                          }),
                        approved_or_denied_countries_or_regions: Schema.optionalKey(
                          Schema.Struct({
                            approved_list: Schema.optionalKey(
                              Schema.Array(Schema.String).annotate({
                                description:
                                  'List of countries/regions from where participants can join this meeting. ',
                              }),
                            ),
                            denied_list: Schema.optionalKey(
                              Schema.Array(Schema.String).annotate({
                                description:
                                  'List of countries/regions from where participants can not join this meeting. ',
                              }),
                            ),
                            enable: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                              }),
                            ),
                            method: Schema.optionalKey(
                              Schema.Literals(['approve', 'deny']).annotate({
                                description:
                                  'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                              }),
                            ),
                          }).annotate({
                            description:
                              'Approve or block users from specific regions/countries from joining this meeting. \n',
                          }),
                        ),
                        audio: Schema.Literals(['both', 'telephony', 'voip'])
                          .pipe(Schema.withDecodingDefault(Effect.succeed('both')))
                          .annotate({
                            description:
                              'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
                          }),
                        authentication_domains: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
                          }),
                        ),
                        authentication_exception: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              email: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                                  ),
                                ).annotate({ description: 'Email address of the participant.' }),
                              ),
                              name: Schema.optionalKey(
                                Schema.String.annotate({ description: 'Name of the participant.' }),
                              ),
                            }),
                          ).annotate({
                            description:
                              'The participants added here will receive unique meeting invite links and bypass authentication.',
                          }),
                        ),
                        authentication_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                          }),
                        ),
                        authentication_option: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Meeting authentication option id.',
                          }),
                        ),
                        auto_recording: Schema.Literals(['local', 'cloud', 'none'])
                          .pipe(Schema.withDecodingDefault(Effect.succeed('none')))
                          .annotate({
                            description:
                              'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                          }),
                        breakout_room: Schema.optionalKey(
                          Schema.Struct({
                            enable: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                              }),
                            ),
                            rooms: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  name: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description: 'Name of the breakout room.',
                                    }),
                                  ),
                                  participants: Schema.optionalKey(
                                    Schema.Array(Schema.String).annotate({
                                      description:
                                        'Email addresses of the participants who are to be assigned to the breakout room.',
                                    }),
                                  ),
                                }),
                              ).annotate({ description: 'Create room(s).' }),
                            ),
                          }).annotate({
                            description:
                              'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
                          }),
                        ),
                        close_registration: Schema.Boolean.pipe(
                          Schema.withDecodingDefault(Effect.succeed(false)),
                        ).annotate({ description: 'Close registration after event date' }),
                        cn_meeting: Schema.Boolean.pipe(
                          Schema.withDecodingDefault(Effect.succeed(false)),
                        ).annotate({ description: 'Host meeting in China.' }),
                        contact_email: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Contact email for registration' }),
                        ),
                        contact_name: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Contact name for registration' }),
                        ),
                        custom_keys: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              key: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length <= 64, {
                                    expected: 'a string of at most 64 characters',
                                  }),
                                ).annotate({ description: 'Custom key associated with the user.' }),
                              ),
                              value: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length <= 256, {
                                    expected: 'a string of at most 256 characters',
                                  }),
                                ).annotate({
                                  description: 'Value of the custom key associated with the user.',
                                }),
                              ),
                            }),
                          )
                            .check(Schema.isMaxLength(10))
                            .annotate({
                              description: 'Custom keys and values assigned to the meeting.',
                            }),
                        ),
                        encryption_type: Schema.optionalKey(
                          Schema.Literals(['enhanced_encryption', 'e2ee']).annotate({
                            description:
                              'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                          }),
                        ),
                        enforce_login: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                          }),
                        ),
                        enforce_login_domains: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                          }),
                        ),
                        global_dial_in_countries: Schema.optionalKey(
                          Schema.Array(Schema.String).annotate({
                            description: 'List of global dial-in countries',
                          }),
                        ),
                        global_dial_in_numbers: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              city: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'City of the number, if any. For example, Chicago.',
                                }),
                              ),
                              country: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Country code. For example, BR.',
                                }),
                              ),
                              country_name: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Full name of country. For example, Brazil.',
                                }),
                              ),
                              number: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Phone number. For example, +1 2332357613.',
                                }),
                              ),
                              type: Schema.optionalKey(
                                Schema.Literals(['toll', 'tollfree']).annotate({
                                  description: 'Type of number. ',
                                }),
                              ),
                            }),
                          ).annotate({ description: 'Global Dial-in Countries/Regions' }),
                        ),
                        host_video: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Start video when the host joins the meeting.',
                          }),
                        ),
                        in_meeting: Schema.Boolean.pipe(
                          Schema.withDecodingDefault(Effect.succeed(false)),
                        ).annotate({ description: 'Host meeting in India.' }),
                        jbh_time: Schema.optionalKey(
                          Schema.Literals([0, 5, 10]).annotate({
                            description:
                              'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
                          }),
                        ),
                        join_before_host: Schema.Boolean.pipe(
                          Schema.withDecodingDefault(Effect.succeed(false)),
                        ).annotate({
                          description:
                            'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
                        }),
                        language_interpretation: Schema.optionalKey(
                          Schema.Struct({
                            enable: Schema.optionalKey(Schema.Boolean),
                            interpreters: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  email: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                                      ),
                                    ).annotate({
                                      description: 'Email address of the interpreter.',
                                    }),
                                  ),
                                  languages: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                                    }),
                                  ),
                                }),
                              ).annotate({
                                description: 'Information associated with the interpreter.',
                              }),
                            ),
                          }),
                        ),
                        meeting_authentication: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: '`true`- Only authenticated users can join meetings.',
                          }),
                        ),
                        mute_upon_entry: Schema.Boolean.pipe(
                          Schema.withDecodingDefault(Effect.succeed(false)),
                        ).annotate({ description: 'Mute participants upon entry.' }),
                        participant_video: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Start video when participants join the meeting.',
                          }),
                        ),
                        registrants_confirmation_email: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Send confirmation email to registrants upon successful registration.',
                          }),
                        ),
                        registrants_email_notification: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                          }),
                        ),
                        registration_type: Schema.Literals([1, 2, 3])
                          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
                          .annotate({
                            description:
                              'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
                          }),
                        show_share_button: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                          }),
                        ),
                        use_pmi: Schema.Boolean.pipe(
                          Schema.withDecodingDefault(Effect.succeed(false)),
                        ).annotate({
                          description:
                            'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
                        }),
                        waiting_room: Schema.Boolean.pipe(
                          Schema.withDecodingDefault(Effect.succeed(false)),
                        ).annotate({ description: 'Enable waiting room' }),
                        watermark: Schema.Boolean.pipe(
                          Schema.withDecodingDefault(Effect.succeed(false)),
                        ).annotate({ description: 'Add watermark when viewing a shared screen.' }),
                      }).annotate({ description: 'Meeting settings.' }),
                      start_time: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({
                          description:
                            'Meeting start time in GMT/UTC. Start time will not be returned if the meeting is an **instant** meeting. \n',
                        }),
                      ),
                      start_url: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            '<br><aside>The <code>start_url</code> of a Meeting is a URL using which a host or an alternative host can start the Meeting. \n\nThe expiration time for the <code>start_url</code> field listed in the response of [Create a Meeting API](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meetingcreate) is two hours for all regular users. \n\t\nFor users created using the <code>custCreate</code> option via the [Create Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usercreate) API, the expiration time of the <code>start_url</code> field is 90 days.\n\t\nFor security reasons, to retrieve the updated value for the <code>start_url</code> field programmatically (after the expiry time), you must call the [Retrieve a Meeting API](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meeting) and refer to the value of the <code>start_url</code> field in the response.</aside><br>This URL should only be used by the host of the meeting and **should not be shared with anyone other than the host** of the meeting as anyone with this URL will be able to login to the Zoom Client as the host of the meeting.',
                        }),
                      ),
                      status: Schema.optionalKey(
                        Schema.Literals(['waiting', 'started']).annotate({
                          description: 'Meeting status',
                        }),
                      ),
                      timezone: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Timezone to format the meeting start time on the .',
                        }),
                      ),
                      topic: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Meeting topic.' }),
                      ),
                      tracking_fields: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            field: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Label of the tracking field.',
                              }),
                            ),
                            value: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Value for the field.' }),
                            ),
                            visible: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  'Indicates whether the [tracking field](https://support.zoom.us/hc/en-us/articles/115000293426-Scheduling-Tracking-Fields) is visible in the meeting scheduling options in the Zoom Web Portal or not.\n\n`true`: Tracking field is visible. <br>\n\n`false`: Tracking field is not visible to the users when they look at the meeting details in the Zoom Web Portal but the field was used while scheduling this meeting via API. An invisible tracking field can be used by users while scheduling meetings via API only. ',
                              }),
                            ),
                          }),
                        ).annotate({ description: 'Tracking fields' }),
                      ),
                      type: Schema.Literals([1, 2, 3, 8])
                        .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
                        .annotate({
                          description:
                            'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`4` - PMI Meeting<br>\n`8` - Recurring meeting with a fixed time.',
                        }),
                    }).annotate({ description: 'Meeting object.' }).fields,
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          occurrence_id: Schema.optionalKey(Schema.String),
          show_previous_occurrences: Schema.optionalKey(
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          occurrence_id: Schema.optionalKey(Schema.String),
          schedule_for_reminder: Schema.optionalKey(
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
          cancel_meeting_reminder: Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ occurrence_id: Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            schedule_for: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Email or userId if you want to schedule meeting for another user.',
              }),
            ),
          }).fields,
          ...Schema.Struct({
            agenda: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 2000, {
                  expected: 'a string of at most 2000 characters',
                }),
              ).annotate({ description: 'Meeting description.' }),
            ),
            duration: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Meeting duration (minutes). Used for scheduled meetings only.',
              }),
            ),
            password: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 10, {
                  expected: 'a string of at most 10 characters',
                }),
              ).annotate({
                description:
                  'Meeting passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
              }),
            ),
            recurrence: Schema.Struct({
              end_date_time: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                }),
              ),
              end_times: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(365))
                .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
                .annotate({
                  description:
                    'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
                }),
              monthly_day: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
                .annotate({
                  description:
                    "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                }),
              monthly_week: Schema.optionalKey(
                Schema.Literals([-1, 1, 2, 3, 4]).annotate({
                  description:
                    "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                }),
              ),
              monthly_week_day: Schema.optionalKey(
                Schema.Literals([1, 2, 3, 4, 5, 6, 7]).annotate({
                  description:
                    "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                }),
              ),
              repeat_interval: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
                }),
              ),
              type: Schema.Literals([1, 2, 3]).annotate({
                description:
                  'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
              }),
              weekly_days: Schema.Literals(['1', '2', '3', '4', '5', '6', '7'])
                .pipe(Schema.withDecodingDefault(Effect.succeed('1')))
                .annotate({
                  description:
                    'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
                }),
            }).annotate({
              description:
                'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
            }),
            settings: Schema.Struct({
              ...Schema.Struct({
                allow_multiple_devices: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                  }),
                ),
                alternative_hosts: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
                  }),
                ),
                alternative_hosts_email_notification: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(true)),
                ).annotate({
                  description:
                    'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
                }),
                approval_type: Schema.Literals([0, 1, 2])
                  .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
                  .annotate({
                    description:
                      'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                  }),
                approved_or_denied_countries_or_regions: Schema.optionalKey(
                  Schema.Struct({
                    approved_list: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description:
                          'List of countries/regions from where participants can join this meeting. ',
                      }),
                    ),
                    denied_list: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description:
                          'List of countries/regions from where participants can not join this meeting. ',
                      }),
                    ),
                    enable: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                      }),
                    ),
                    method: Schema.optionalKey(
                      Schema.Literals(['approve', 'deny']).annotate({
                        description:
                          'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                      }),
                    ),
                  }).annotate({
                    description:
                      'Approve or block users from specific regions/countries from joining this meeting. \n',
                  }),
                ),
                audio: Schema.Literals(['both', 'telephony', 'voip'])
                  .pipe(Schema.withDecodingDefault(Effect.succeed('both')))
                  .annotate({
                    description:
                      'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
                  }),
                authentication_domains: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
                  }),
                ),
                authentication_exception: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      email: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                        ).annotate({ description: 'Email address of the participant.' }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Name of the participant.' }),
                      ),
                    }),
                  ).annotate({
                    description:
                      'The participants added here will receive unique meeting invite links and bypass authentication.',
                  }),
                ),
                authentication_name: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                  }),
                ),
                authentication_option: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Meeting authentication option id.' }),
                ),
                auto_recording: Schema.Literals(['local', 'cloud', 'none'])
                  .pipe(Schema.withDecodingDefault(Effect.succeed('none')))
                  .annotate({
                    description:
                      'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                  }),
                breakout_room: Schema.optionalKey(
                  Schema.Struct({
                    enable: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                      }),
                    ),
                    rooms: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Name of the breakout room.' }),
                          ),
                          participants: Schema.optionalKey(
                            Schema.Array(Schema.String).annotate({
                              description:
                                'Email addresses of the participants who are to be assigned to the breakout room.',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'Create room(s).' }),
                    ),
                  }).annotate({
                    description:
                      'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
                  }),
                ),
                close_registration: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(false)),
                ).annotate({ description: 'Close registration after event date' }),
                cn_meeting: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(false)),
                ).annotate({ description: 'Host meeting in China.' }),
                contact_email: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Contact email for registration' }),
                ),
                contact_name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Contact name for registration' }),
                ),
                custom_keys: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      key: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 64, {
                            expected: 'a string of at most 64 characters',
                          }),
                        ).annotate({ description: 'Custom key associated with the user.' }),
                      ),
                      value: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 256, {
                            expected: 'a string of at most 256 characters',
                          }),
                        ).annotate({
                          description: 'Value of the custom key associated with the user.',
                        }),
                      ),
                    }),
                  )
                    .check(Schema.isMaxLength(10))
                    .annotate({ description: 'Custom keys and values assigned to the meeting.' }),
                ),
                encryption_type: Schema.optionalKey(
                  Schema.Literals(['enhanced_encryption', 'e2ee']).annotate({
                    description:
                      'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                  }),
                ),
                enforce_login: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                  }),
                ),
                enforce_login_domains: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                  }),
                ),
                global_dial_in_countries: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'List of global dial-in countries',
                  }),
                ),
                global_dial_in_numbers: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      city: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'City of the number, if any. For example, Chicago.',
                        }),
                      ),
                      country: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Country code. For example, BR.' }),
                      ),
                      country_name: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Full name of country. For example, Brazil.',
                        }),
                      ),
                      number: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Phone number. For example, +1 2332357613.',
                        }),
                      ),
                      type: Schema.optionalKey(
                        Schema.Literals(['toll', 'tollfree']).annotate({
                          description: 'Type of number. ',
                        }),
                      ),
                    }),
                  ).annotate({ description: 'Global Dial-in Countries/Regions' }),
                ),
                host_video: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Start video when the host joins the meeting.',
                  }),
                ),
                in_meeting: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(false)),
                ).annotate({ description: 'Host meeting in India.' }),
                jbh_time: Schema.optionalKey(
                  Schema.Literals([0, 5, 10]).annotate({
                    description:
                      'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
                  }),
                ),
                join_before_host: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(false)),
                ).annotate({
                  description:
                    'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
                }),
                language_interpretation: Schema.optionalKey(
                  Schema.Struct({
                    enable: Schema.optionalKey(Schema.Boolean),
                    interpreters: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          email: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                            ).annotate({ description: 'Email address of the interpreter.' }),
                          ),
                          languages: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'Information associated with the interpreter.' }),
                    ),
                  }),
                ),
                meeting_authentication: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: '`true`- Only authenticated users can join meetings.',
                  }),
                ),
                mute_upon_entry: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(false)),
                ).annotate({ description: 'Mute participants upon entry.' }),
                participant_video: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Start video when participants join the meeting.',
                  }),
                ),
                registrants_confirmation_email: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Send confirmation email to registrants upon successful registration.',
                  }),
                ),
                registrants_email_notification: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                  }),
                ),
                registration_type: Schema.Literals([1, 2, 3])
                  .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
                  .annotate({
                    description:
                      'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
                  }),
                show_share_button: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                  }),
                ),
                use_pmi: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(false)),
                ).annotate({
                  description:
                    'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
                }),
                waiting_room: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(false)),
                ).annotate({ description: 'Enable waiting room' }),
                watermark: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(false)),
                ).annotate({ description: 'Add watermark when viewing a shared screen.' }),
              }).annotate({ description: 'Meeting settings.' }).fields,
              ...Schema.Struct({
                registrants_confirmation_email: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Send confirmation Email to Registrants',
                  }),
                ),
              }).fields,
            }),
            start_time: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  "Meeting start time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss'Z'\", always use GMT time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss\", you should use local time and  specify the time zone. Only used for scheduled meetings and recurring meetings with a fixed time.",
              }),
            ),
            template_id: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Unique identifier of the meeting template. \n\nUse this field if you would like to [schedule the meeting from a meeting template](https://support.zoom.us/hc/en-us/articles/360036559151-Meeting-templates#h_86f06cff-0852-4998-81c5-c83663c176fb). You can retrieve the value of this field by calling the [List meeting templates]() API.',
              }),
            ),
            timezone: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
              }),
            ),
            topic: Schema.optionalKey(Schema.String.annotate({ description: 'Meeting topic.' })),
            tracking_fields: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  field: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Tracking fields type' }),
                  ),
                  value: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Tracking fields value' }),
                  ),
                }),
              ).annotate({ description: 'Tracking fields' }),
            ),
            type: Schema.Literals([1, 2, 3, 8])
              .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
              .annotate({
                description:
                  'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with a fixed time.',
              }),
          })
            .annotate({ description: 'Base object for sessions.' })
            .annotate({ description: 'Meeting object' }).fields,
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            schedule_for: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Email or userId if you want to schedule meeting for another user.',
              }),
            ),
          }).fields,
          ...Schema.Struct({
            agenda: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 2000, {
                  expected: 'a string of at most 2000 characters',
                }),
              ).annotate({ description: 'Meeting description.' }),
            ),
            duration: Schema.optionalKey(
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
                .check(Schema.isInt())
                .annotate({
                  description: 'Meeting duration (minutes). Used for scheduled meetings only.',
                }),
            ),
            password: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 10, {
                  expected: 'a string of at most 10 characters',
                }),
              ).annotate({
                description:
                  'Meeting passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
              }),
            ),
            recurrence: Schema.Struct({
              end_date_time: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                }),
              ),
              end_times: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isLessThanOrEqualTo(365))
                .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
                .annotate({
                  description:
                    'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
                }),
              monthly_day: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
                .annotate({
                  description:
                    "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                }),
              monthly_week: Schema.optionalKey(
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
                  .pipe(Schema.decodeTo(Schema.Literals([-1, 1, 2, 3, 4])))
                  .annotate({
                    description:
                      "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                  }),
              ),
              monthly_week_day: Schema.optionalKey(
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
                  .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4, 5, 6, 7])))
                  .annotate({
                    description:
                      "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                  }),
              ),
              repeat_interval: Schema.optionalKey(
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
                  .check(Schema.isInt())
                  .annotate({
                    description:
                      'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
                  }),
              ),
              type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3])))
                .annotate({
                  description:
                    'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
                }),
              weekly_days: Schema.Literals(['1', '2', '3', '4', '5', '6', '7'])
                .pipe(Schema.withDecodingDefaultType(Effect.succeed('1')))
                .annotate({
                  description:
                    'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
                }),
            }).annotate({
              description:
                'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
            }),
            settings: Schema.Struct({
              ...Schema.Struct({
                allow_multiple_devices: Schema.optionalKey(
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
                    .annotate({
                      description:
                        'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                    }),
                ),
                alternative_hosts: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
                  }),
                ),
                alternative_hosts_email_notification: Schema.String.check(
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
                  .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
                  .annotate({
                    description:
                      'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
                  }),
                approval_type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2])))
                  .pipe(Schema.withDecodingDefaultType(Effect.succeed(2)))
                  .annotate({
                    description:
                      'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                  }),
                approved_or_denied_countries_or_regions: Schema.optionalKey(
                  Schema.Struct({
                    approved_list: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ).annotate({
                        description:
                          'List of countries/regions from where participants can join this meeting. ',
                      }),
                    ),
                    denied_list: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ).annotate({
                        description:
                          'List of countries/regions from where participants can not join this meeting. ',
                      }),
                    ),
                    enable: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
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
                        .annotate({
                          description:
                            '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                        }),
                    ),
                    method: Schema.optionalKey(
                      Schema.Literals(['approve', 'deny']).annotate({
                        description:
                          'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                      }),
                    ),
                  }).annotate({
                    description:
                      'Approve or block users from specific regions/countries from joining this meeting. \n',
                  }),
                ),
                audio: Schema.Literals(['both', 'telephony', 'voip'])
                  .pipe(Schema.withDecodingDefaultType(Effect.succeed('both')))
                  .annotate({
                    description:
                      'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
                  }),
                authentication_domains: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
                  }),
                ),
                authentication_exception: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.Struct({
                          email: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                            ).annotate({ description: 'Email address of the participant.' }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Name of the participant.' }),
                          ),
                        }),
                      ),
                    ),
                  ).annotate({
                    description:
                      'The participants added here will receive unique meeting invite links and bypass authentication.',
                  }),
                ),
                authentication_name: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                  }),
                ),
                authentication_option: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Meeting authentication option id.' }),
                ),
                auto_recording: Schema.Literals(['local', 'cloud', 'none'])
                  .pipe(Schema.withDecodingDefaultType(Effect.succeed('none')))
                  .annotate({
                    description:
                      'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                  }),
                breakout_room: Schema.optionalKey(
                  Schema.Struct({
                    enable: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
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
                        .annotate({
                          description:
                            'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                        }),
                    ),
                    rooms: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.Struct({
                              name: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Name of the breakout room.',
                                }),
                              ),
                              participants: Schema.optionalKey(
                                Schema.Unknown.pipe(
                                  Schema.decodeTo(
                                    Schema.Unknown,
                                    SchemaTransformation.transform<unknown, unknown>({
                                      decode: (input) =>
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
                                      encode: (output) => output,
                                    }),
                                  ),
                                  Schema.decodeTo(Schema.Array(Schema.String)),
                                ).annotate({
                                  description:
                                    'Email addresses of the participants who are to be assigned to the breakout room.',
                                }),
                              ),
                            }),
                          ),
                        ),
                      ).annotate({ description: 'Create room(s).' }),
                    ),
                  }).annotate({
                    description:
                      'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
                  }),
                ),
                close_registration: Schema.String.check(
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
                  .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                  .annotate({ description: 'Close registration after event date' }),
                cn_meeting: Schema.String.check(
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
                  .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                  .annotate({ description: 'Host meeting in China.' }),
                contact_email: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Contact email for registration' }),
                ),
                contact_name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Contact name for registration' }),
                ),
                custom_keys: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.Struct({
                          key: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => [...input].length <= 64, {
                                expected: 'a string of at most 64 characters',
                              }),
                            ).annotate({ description: 'Custom key associated with the user.' }),
                          ),
                          value: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => [...input].length <= 256, {
                                expected: 'a string of at most 256 characters',
                              }),
                            ).annotate({
                              description: 'Value of the custom key associated with the user.',
                            }),
                          ),
                        }),
                      ).check(Schema.isMaxLength(10)),
                    ),
                  ).annotate({ description: 'Custom keys and values assigned to the meeting.' }),
                ),
                encryption_type: Schema.optionalKey(
                  Schema.Literals(['enhanced_encryption', 'e2ee']).annotate({
                    description:
                      'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                  }),
                ),
                enforce_login: Schema.optionalKey(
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
                    .annotate({
                      description:
                        'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                    }),
                ),
                enforce_login_domains: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                  }),
                ),
                global_dial_in_countries: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(Schema.String)),
                  ).annotate({ description: 'List of global dial-in countries' }),
                ),
                global_dial_in_numbers: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.Struct({
                          city: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'City of the number, if any. For example, Chicago.',
                            }),
                          ),
                          country: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Country code. For example, BR.',
                            }),
                          ),
                          country_name: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Full name of country. For example, Brazil.',
                            }),
                          ),
                          number: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Phone number. For example, +1 2332357613.',
                            }),
                          ),
                          type: Schema.optionalKey(
                            Schema.Literals(['toll', 'tollfree']).annotate({
                              description: 'Type of number. ',
                            }),
                          ),
                        }),
                      ),
                    ),
                  ).annotate({ description: 'Global Dial-in Countries/Regions' }),
                ),
                host_video: Schema.optionalKey(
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
                    .annotate({ description: 'Start video when the host joins the meeting.' }),
                ),
                in_meeting: Schema.String.check(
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
                  .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                  .annotate({ description: 'Host meeting in India.' }),
                jbh_time: Schema.optionalKey(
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
                    .pipe(Schema.decodeTo(Schema.Literals([0, 5, 10])))
                    .annotate({
                      description:
                        'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
                    }),
                ),
                join_before_host: Schema.String.check(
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
                  .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                  .annotate({
                    description:
                      'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
                  }),
                language_interpretation: Schema.optionalKey(
                  Schema.Struct({
                    enable: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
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
                    interpreters: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.Struct({
                              email: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                                  ),
                                ).annotate({ description: 'Email address of the interpreter.' }),
                              ),
                              languages: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                                }),
                              ),
                            }),
                          ),
                        ),
                      ).annotate({ description: 'Information associated with the interpreter.' }),
                    ),
                  }),
                ),
                meeting_authentication: Schema.optionalKey(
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
                    .annotate({
                      description: '`true`- Only authenticated users can join meetings.',
                    }),
                ),
                mute_upon_entry: Schema.String.check(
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
                  .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                  .annotate({ description: 'Mute participants upon entry.' }),
                participant_video: Schema.optionalKey(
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
                    .annotate({ description: 'Start video when participants join the meeting.' }),
                ),
                registrants_confirmation_email: Schema.optionalKey(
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
                    .annotate({
                      description:
                        'Send confirmation email to registrants upon successful registration.',
                    }),
                ),
                registrants_email_notification: Schema.optionalKey(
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
                    .annotate({
                      description:
                        'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                    }),
                ),
                registration_type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3])))
                  .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
                  .annotate({
                    description:
                      'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
                  }),
                show_share_button: Schema.optionalKey(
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
                    .annotate({
                      description:
                        'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                    }),
                ),
                use_pmi: Schema.String.check(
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
                  .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                  .annotate({
                    description:
                      'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
                  }),
                waiting_room: Schema.String.check(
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
                  .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                  .annotate({ description: 'Enable waiting room' }),
                watermark: Schema.String.check(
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
                  .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                  .annotate({ description: 'Add watermark when viewing a shared screen.' }),
              }).annotate({ description: 'Meeting settings.' }).fields,
              ...Schema.Struct({
                registrants_confirmation_email: Schema.optionalKey(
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
                    .annotate({ description: 'Send confirmation Email to Registrants' }),
                ),
              }).fields,
            }),
            start_time: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  "Meeting start time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss'Z'\", always use GMT time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss\", you should use local time and  specify the time zone. Only used for scheduled meetings and recurring meetings with a fixed time.",
              }),
            ),
            template_id: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Unique identifier of the meeting template. \n\nUse this field if you would like to [schedule the meeting from a meeting template](https://support.zoom.us/hc/en-us/articles/360036559151-Meeting-templates#h_86f06cff-0852-4998-81c5-c83663c176fb). You can retrieve the value of this field by calling the [List meeting templates]() API.',
              }),
            ),
            timezone: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
              }),
            ),
            topic: Schema.optionalKey(Schema.String.annotate({ description: 'Meeting topic.' })),
            tracking_fields: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Struct({
                      field: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Tracking fields type' }),
                      ),
                      value: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Tracking fields value' }),
                      ),
                    }),
                  ),
                ),
              ).annotate({ description: 'Tracking fields' }),
            ),
            type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 8])))
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(2)))
              .annotate({
                description:
                  'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with a fixed time.',
              }),
          })
            .annotate({ description: 'Base object for sessions.' })
            .annotate({ description: 'Meeting object' }).fields,
        }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    polls: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Meeting Poll ID' }),
                          ),
                          questions: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                answers: Schema.optionalKey(
                                  Schema.Array(Schema.String).annotate({
                                    description: 'Answers to questons',
                                  }),
                                ),
                                name: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Name of question.' }),
                                ),
                                type: Schema.optionalKey(
                                  Schema.Literals(['single', 'multiple']).annotate({
                                    description: 'Poll question and answer type.',
                                  }),
                                ),
                              }),
                            ),
                          ),
                          status: Schema.optionalKey(
                            Schema.Literals(['notstart', 'started', 'ended', 'sharing']).annotate({
                              description:
                                'Status of the Meeting Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
                            }),
                          ),
                          title: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Title for the Poll' }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    polls: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Meeting Poll ID' }),
                          ),
                          questions: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                answers: Schema.optionalKey(
                                  Schema.Array(Schema.String).annotate({
                                    description: 'Answers to questons',
                                  }),
                                ),
                                name: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Name of question.' }),
                                ),
                                type: Schema.optionalKey(
                                  Schema.Literals(['single', 'multiple']).annotate({
                                    description: 'Poll question and answer type.',
                                  }),
                                ),
                              }),
                            ),
                          ),
                          status: Schema.optionalKey(
                            Schema.Literals(['notstart', 'started', 'ended', 'sharing']).annotate({
                              description:
                                'Status of the Meeting Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
                            }),
                          ),
                          title: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Title for the Poll' }),
                          ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ meetingId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          questions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                answers: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'Possible answers for the question.',
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Name of the question.' }),
                ),
                type: Schema.optionalKey(
                  Schema.Literals(['single', 'multiple']).annotate({
                    description:
                      'Question type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                  }),
                ),
              }),
            ),
          ),
          title: Schema.optionalKey(Schema.String.annotate({ description: 'Meeting Poll Title.' })),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          questions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    answers: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ).annotate({ description: 'Possible answers for the question.' }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Name of the question.' }),
                    ),
                    type: Schema.optionalKey(
                      Schema.Literals(['single', 'multiple']).annotate({
                        description:
                          'Question type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                      }),
                    ),
                  }),
                ),
              ),
            ),
          ),
          title: Schema.optionalKey(Schema.String.annotate({ description: 'Meeting Poll Title.' })),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    invitation: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Meeting invitation.' }),
                    ),
                  }).annotate({ description: 'Meeting invitation details.' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    invitation: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Meeting invitation.' }),
                    ),
                  }).annotate({ description: 'Meeting invitation details.' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    page_url: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Live streaming page URL. This is the URL using which anyone can view the live stream of the meeting.',
                      }),
                    ),
                    stream_key: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Stream Key.' }),
                    ),
                    stream_url: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Stream URL.' }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    page_url: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Live streaming page URL. This is the URL using which anyone can view the live stream of the meeting.',
                      }),
                    ),
                    stream_key: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Stream Key.' }),
                    ),
                    stream_url: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Stream URL.' }),
                    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ meetingId: Schema.String }))),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_url: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ).annotate({ description: 'The livestream page URL.' }),
          ),
          stream_key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 512, {
              expected: 'a string of at most 512 characters',
            }),
          ).annotate({ description: 'Stream name and key.' }),
          stream_url: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({ description: 'Streaming URL.' }),
        }).annotate({ description: 'Meeting live stream.' }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_url: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ).annotate({ description: 'The livestream page URL.' }),
          ),
          stream_key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 512, {
              expected: 'a string of at most 512 characters',
            }),
          ).annotate({ description: 'Stream name and key.' }),
          stream_url: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({ description: 'Streaming URL.' }),
        }).annotate({ description: 'Meeting live stream.' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(
            Schema.Literals(['start', 'stop']).annotate({
              description:
                'Update the status of a livestream.\n\nThe value can be one of the following:<br>\n`start`: Start a live stream. <br>\n`stop`: Stop an ongoing live stream.',
            }),
          ),
          settings: Schema.optionalKey(
            Schema.Struct({
              active_speaker_name: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Display the name of the active speaker during a live stream.',
                }),
              ),
              display_name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'Display name of the live stream.' }),
              ),
            }).annotate({
              description:
                'Update the settings of a live streaming session. The settings can only be updated for a live stream that has been stopped. You can not update the settings of an ongoing live stream.',
            }),
          ),
        }).annotate({ description: 'Meeting live stream status.' }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(
            Schema.Literals(['start', 'stop']).annotate({
              description:
                'Update the status of a livestream.\n\nThe value can be one of the following:<br>\n`start`: Start a live stream. <br>\n`stop`: Stop an ongoing live stream.',
            }),
          ),
          settings: Schema.optionalKey(
            Schema.Struct({
              active_speaker_name: Schema.optionalKey(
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
                  .annotate({
                    description: 'Display the name of the active speaker during a live stream.',
                  }),
              ),
              display_name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'Display name of the live stream.' }),
              ),
            }).annotate({
              description:
                'Update the settings of a live streaming session. The settings can only be updated for a live stream that has been stopped. You can not update the settings of an ongoing live stream.',
            }),
          ),
        }).annotate({ description: 'Meeting live stream status.' }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    polls: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          ...Schema.Struct({
                            id: Schema.optionalKey(
                              Schema.String.annotate({ description: 'ID of Poll' }),
                            ),
                            status: Schema.optionalKey(
                              Schema.Literals(['notstart', 'started', 'ended', 'sharing']).annotate(
                                {
                                  description:
                                    'Status of Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
                                },
                              ),
                            ),
                          }).fields,
                          ...Schema.Struct({
                            questions: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  answers: Schema.optionalKey(
                                    Schema.Array(Schema.String).annotate({
                                      description: 'Answers to the questions',
                                    }),
                                  ),
                                  name: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description: 'Question to be asked to the attendees.',
                                    }),
                                  ),
                                  type: Schema.optionalKey(
                                    Schema.Literals(['single', 'multiple']).annotate({
                                      description:
                                        'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                                    }),
                                  ),
                                }),
                              ).annotate({ description: 'Array of Polls' }),
                            ),
                            title: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Title for the poll.' }),
                            ),
                          }).annotate({ description: 'Poll' }).fields,
                        }),
                      ).annotate({ description: 'Array of Polls' }),
                    ),
                    total_records: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of all records available across pages',
                      }),
                    ),
                  }).annotate({ description: 'Poll List' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    polls: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          ...Schema.Struct({
                            id: Schema.optionalKey(
                              Schema.String.annotate({ description: 'ID of Poll' }),
                            ),
                            status: Schema.optionalKey(
                              Schema.Literals(['notstart', 'started', 'ended', 'sharing']).annotate(
                                {
                                  description:
                                    'Status of Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
                                },
                              ),
                            ),
                          }).fields,
                          ...Schema.Struct({
                            questions: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  answers: Schema.optionalKey(
                                    Schema.Array(Schema.String).annotate({
                                      description: 'Answers to the questions',
                                    }),
                                  ),
                                  name: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description: 'Question to be asked to the attendees.',
                                    }),
                                  ),
                                  type: Schema.optionalKey(
                                    Schema.Literals(['single', 'multiple']).annotate({
                                      description:
                                        'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                                    }),
                                  ),
                                }),
                              ).annotate({ description: 'Array of Polls' }),
                            ),
                            title: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Title for the poll.' }),
                            ),
                          }).annotate({ description: 'Poll' }).fields,
                        }),
                      ).annotate({ description: 'Array of Polls' }),
                    ),
                    total_records: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of all records available across pages',
                      }),
                    ),
                  }).annotate({ description: 'Poll List' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Meeting Poll ID' }),
                      ),
                      status: Schema.optionalKey(
                        Schema.Literals(['notstart', 'started', 'ended', 'sharing']).annotate({
                          description:
                            'Status of the Meeting Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
                        }),
                      ),
                    }).fields,
                    ...Schema.Struct({
                      questions: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            answers: Schema.optionalKey(
                              Schema.Array(Schema.String).annotate({
                                description: 'Answers to the questions',
                              }),
                            ),
                            name: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Question to be asked to the attendees.',
                              }),
                            ),
                            type: Schema.optionalKey(
                              Schema.Literals(['single', 'multiple']).annotate({
                                description:
                                  'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                              }),
                            ),
                          }),
                        ).annotate({ description: 'Array of Polls' }),
                      ),
                      title: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Title for the poll.' }),
                      ),
                    }).annotate({ description: 'Poll' }).fields,
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Meeting Poll ID' }),
                      ),
                      status: Schema.optionalKey(
                        Schema.Literals(['notstart', 'started', 'ended', 'sharing']).annotate({
                          description:
                            'Status of the Meeting Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
                        }),
                      ),
                    }).fields,
                    ...Schema.Struct({
                      questions: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            answers: Schema.optionalKey(
                              Schema.Array(Schema.String).annotate({
                                description: 'Answers to the questions',
                              }),
                            ),
                            name: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Question to be asked to the attendees.',
                              }),
                            ),
                            type: Schema.optionalKey(
                              Schema.Literals(['single', 'multiple']).annotate({
                                description:
                                  'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                              }),
                            ),
                          }),
                        ).annotate({ description: 'Array of Polls' }),
                      ),
                      title: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Title for the poll.' }),
                      ),
                    }).annotate({ description: 'Poll' }).fields,
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          questions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                answers: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({ description: 'Answers to the questions' }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Question to be asked to the attendees.' }),
                ),
                type: Schema.optionalKey(
                  Schema.Literals(['single', 'multiple']).annotate({
                    description:
                      'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                  }),
                ),
              }),
            ).annotate({ description: 'Array of Polls' }),
          ),
          title: Schema.optionalKey(Schema.String.annotate({ description: 'Title for the poll.' })),
        }).annotate({ description: 'Poll' }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          questions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    answers: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ).annotate({ description: 'Answers to the questions' }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Question to be asked to the attendees.',
                      }),
                    ),
                    type: Schema.optionalKey(
                      Schema.Literals(['single', 'multiple']).annotate({
                        description:
                          'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                      }),
                    ),
                  }),
                ),
              ),
            ).annotate({ description: 'Array of Polls' }),
          ),
          title: Schema.optionalKey(Schema.String.annotate({ description: 'Title for the poll.' })),
        }).annotate({ description: 'Poll' }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Meeting Poll ID' }),
                      ),
                      status: Schema.optionalKey(
                        Schema.Literals(['notstart', 'started', 'ended', 'sharing']).annotate({
                          description:
                            'Status of the Meeting Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
                        }),
                      ),
                    }).fields,
                    ...Schema.Struct({
                      questions: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            answers: Schema.optionalKey(
                              Schema.Array(Schema.String).annotate({
                                description: 'Answers to the questions',
                              }),
                            ),
                            name: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Question to be asked to the attendees.',
                              }),
                            ),
                            type: Schema.optionalKey(
                              Schema.Literals(['single', 'multiple']).annotate({
                                description:
                                  'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                              }),
                            ),
                          }),
                        ).annotate({ description: 'Array of Polls' }),
                      ),
                      title: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Title for the poll.' }),
                      ),
                    }).annotate({ description: 'Poll' }).fields,
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Meeting Poll ID' }),
                      ),
                      status: Schema.optionalKey(
                        Schema.Literals(['notstart', 'started', 'ended', 'sharing']).annotate({
                          description:
                            'Status of the Meeting Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
                        }),
                      ),
                    }).fields,
                    ...Schema.Struct({
                      questions: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            answers: Schema.optionalKey(
                              Schema.Array(Schema.String).annotate({
                                description: 'Answers to the questions',
                              }),
                            ),
                            name: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Question to be asked to the attendees.',
                              }),
                            ),
                            type: Schema.optionalKey(
                              Schema.Literals(['single', 'multiple']).annotate({
                                description:
                                  'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                              }),
                            ),
                          }),
                        ).annotate({ description: 'Array of Polls' }),
                      ),
                      title: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Title for the poll.' }),
                      ),
                    }).annotate({ description: 'Poll' }).fields,
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          pollId: Schema.String,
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          pollId: Schema.String,
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          questions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                answers: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({ description: 'Answers to the questions' }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Question to be asked to the attendees.' }),
                ),
                type: Schema.optionalKey(
                  Schema.Literals(['single', 'multiple']).annotate({
                    description:
                      'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                  }),
                ),
              }),
            ).annotate({ description: 'Array of Polls' }),
          ),
          title: Schema.optionalKey(Schema.String.annotate({ description: 'Title for the poll.' })),
        }).annotate({ description: 'Poll' }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          questions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    answers: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ).annotate({ description: 'Answers to the questions' }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Question to be asked to the attendees.',
                      }),
                    ),
                    type: Schema.optionalKey(
                      Schema.Literals(['single', 'multiple']).annotate({
                        description:
                          'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                      }),
                    ),
                  }),
                ),
              ),
            ).annotate({ description: 'Array of Polls' }),
          ),
          title: Schema.optionalKey(Schema.String.annotate({ description: 'Title for the poll.' })),
        }).annotate({ description: 'Poll' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          pollId: Schema.String,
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      ...Schema.Struct({
                        account_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Unique Identifier of the user account.',
                          }),
                        ),
                        duration: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Meeting duration.',
                          }),
                        ),
                        host_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'ID of the user set as host of meeting.',
                          }),
                        ),
                        id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Meeting ID - also known as the meeting number.',
                          }),
                        ),
                        recording_count: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Number of recording files returned in the response of this API call.',
                          }),
                        ),
                        start_time: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({ description: 'The time at which the meeting started.' }),
                        ),
                        topic: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Meeting topic.' }),
                        ),
                        total_size: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Total size of the recording.' }),
                        ),
                        type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Type of the meeting that was recorded.\n\nMeeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
                          }),
                        ),
                        uuid: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Unique Meeting Identifier. Each instance of the meeting will have its own UUID.',
                          }),
                        ),
                      }).fields,
                      ...Schema.Struct({
                        recording_files: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              deleted_time: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The time at which recording was deleted. Returned in the response only for trash query.',
                                }),
                              ),
                              download_url: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "The URL using which the recording file can be downloaded. **To access a private or password protected cloud recording of a user in your account, you can use a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the `access_token` query parameter and include this query parameter at the end of the URL as shown in the example.**  \n<br>\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ JWT Token }}`\n\n**Similarly, if the user has installed your OAuth app that contains recording scope(s), you can also use the user's [OAuth access token](https://marketplace.zoom.us/docs/guides/auth/oauth) to download the Cloud Recording.**<br>\n\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ OAuth Access Token }}`\n\n",
                                }),
                              ),
                              file_size: Schema.optionalKey(
                                Schema.Number.annotate({ description: 'The recording file size.' }),
                              ),
                              file_type: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The recording file type. The value of this field could be one of the following:<br>\n`MP4`: Video file of the recording.<br>`M4A` Audio-only file of the recording.<br>`TIMELINE`: Timestamp file of the recording in JSON file format. To get a timeline file, the "Add a timestamp to the recording" setting must be enabled in the [recording settings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-recording#h_3f14c3a4-d16b-4a3c-bbe5-ef7d24500048). The time will display in the host\'s timezone, set on their Zoom profile.\n<br> `TRANSCRIPT`: Transcription file of the recording in VTT format.<br> `CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>`CC`: File containing closed captions of the recording in VTT file format.<br>`CSV`: File containing polling data in csv format.\n\n<br>\n\nA recording file object with file type of either `CC` or `TIMELINE` **does not have** the following properties:<br>\n\t`id`, `status`, `file_size`, `recording_type`, and `play_url`.',
                                }),
                              ),
                              id: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The recording file ID. Included in the response of general query.',
                                }),
                              ),
                              meeting_id: Schema.optionalKey(
                                Schema.String.annotate({ description: 'The meeting ID. ' }),
                              ),
                              play_url: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The URL using which a recording file can be played.',
                                }),
                              ),
                              recording_end: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The recording end time. Response in general query.',
                                }),
                              ),
                              recording_start: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The recording start time.',
                                }),
                              ),
                              recording_type: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The recording type. The value of this field can be one of the following:<br>`shared_screen_with_speaker_view(CC)`<br>`shared_screen_with_speaker_view`<br>`shared_screen_with_gallery_view`<br>`speaker_view`<br>`gallery_view`<br>`shared_screen`<br>`audio_only`<br>`audio_transcript`<br>`chat_file`<br>`active_speaker`<br>`poll`',
                                }),
                              ),
                              status: Schema.optionalKey(
                                Schema.Literal('completed').annotate({
                                  description: 'The recording status.',
                                }),
                              ),
                            }).annotate({ description: 'Recording file object.' }),
                          ).annotate({ description: 'List of recording file.' }),
                        ),
                      }).annotate({ description: 'List of recording file.' }).fields,
                    }).annotate({ description: 'The recording meeting object.' }).fields,
                    ...Schema.Struct({
                      download_access_token: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'JWT token for downloading the meeting recording.\n This is only returned if the `include_fields` query parameter contains `download_access_token`.',
                        }),
                      ),
                    }).fields,
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      ...Schema.Struct({
                        account_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Unique Identifier of the user account.',
                          }),
                        ),
                        duration: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Meeting duration.',
                          }),
                        ),
                        host_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'ID of the user set as host of meeting.',
                          }),
                        ),
                        id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Meeting ID - also known as the meeting number.',
                          }),
                        ),
                        recording_count: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Number of recording files returned in the response of this API call.',
                          }),
                        ),
                        start_time: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({ description: 'The time at which the meeting started.' }),
                        ),
                        topic: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Meeting topic.' }),
                        ),
                        total_size: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Total size of the recording.' }),
                        ),
                        type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Type of the meeting that was recorded.\n\nMeeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
                          }),
                        ),
                        uuid: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Unique Meeting Identifier. Each instance of the meeting will have its own UUID.',
                          }),
                        ),
                      }).fields,
                      ...Schema.Struct({
                        recording_files: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              deleted_time: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The time at which recording was deleted. Returned in the response only for trash query.',
                                }),
                              ),
                              download_url: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "The URL using which the recording file can be downloaded. **To access a private or password protected cloud recording of a user in your account, you can use a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the `access_token` query parameter and include this query parameter at the end of the URL as shown in the example.**  \n<br>\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ JWT Token }}`\n\n**Similarly, if the user has installed your OAuth app that contains recording scope(s), you can also use the user's [OAuth access token](https://marketplace.zoom.us/docs/guides/auth/oauth) to download the Cloud Recording.**<br>\n\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ OAuth Access Token }}`\n\n",
                                }),
                              ),
                              file_size: Schema.optionalKey(
                                Schema.Number.annotate({ description: 'The recording file size.' }),
                              ),
                              file_type: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The recording file type. The value of this field could be one of the following:<br>\n`MP4`: Video file of the recording.<br>`M4A` Audio-only file of the recording.<br>`TIMELINE`: Timestamp file of the recording in JSON file format. To get a timeline file, the "Add a timestamp to the recording" setting must be enabled in the [recording settings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-recording#h_3f14c3a4-d16b-4a3c-bbe5-ef7d24500048). The time will display in the host\'s timezone, set on their Zoom profile.\n<br> `TRANSCRIPT`: Transcription file of the recording in VTT format.<br> `CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>`CC`: File containing closed captions of the recording in VTT file format.<br>`CSV`: File containing polling data in csv format.\n\n<br>\n\nA recording file object with file type of either `CC` or `TIMELINE` **does not have** the following properties:<br>\n\t`id`, `status`, `file_size`, `recording_type`, and `play_url`.',
                                }),
                              ),
                              id: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The recording file ID. Included in the response of general query.',
                                }),
                              ),
                              meeting_id: Schema.optionalKey(
                                Schema.String.annotate({ description: 'The meeting ID. ' }),
                              ),
                              play_url: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The URL using which a recording file can be played.',
                                }),
                              ),
                              recording_end: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The recording end time. Response in general query.',
                                }),
                              ),
                              recording_start: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The recording start time.',
                                }),
                              ),
                              recording_type: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The recording type. The value of this field can be one of the following:<br>`shared_screen_with_speaker_view(CC)`<br>`shared_screen_with_speaker_view`<br>`shared_screen_with_gallery_view`<br>`speaker_view`<br>`gallery_view`<br>`shared_screen`<br>`audio_only`<br>`audio_transcript`<br>`chat_file`<br>`active_speaker`<br>`poll`',
                                }),
                              ),
                              status: Schema.optionalKey(
                                Schema.Literal('completed').annotate({
                                  description: 'The recording status.',
                                }),
                              ),
                            }).annotate({ description: 'Recording file object.' }),
                          ).annotate({ description: 'List of recording file.' }),
                        ),
                      }).annotate({ description: 'List of recording file.' }).fields,
                    }).annotate({ description: 'The recording meeting object.' }).fields,
                    ...Schema.Struct({
                      download_access_token: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'JWT token for downloading the meeting recording.\n This is only returned if the `include_fields` query parameter contains `download_access_token`.',
                        }),
                      ),
                    }).fields,
                  }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ meetingId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_fields: Schema.optionalKey(Schema.String),
          ttl: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(604800),
              ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ meetingId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literals(['trash', 'delete']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('trash')),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      next_page_token: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                        }),
                      ),
                      page_count: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'The number of pages returned for the request made.',
                        }),
                      ),
                      page_number: Schema.Number.check(Schema.isInt())
                        .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
                        .annotate({
                          description:
                            '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
                        }),
                      page_size: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isLessThanOrEqualTo(300),
                      )
                        .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
                        .annotate({
                          description: 'The number of records returned with a single API call.',
                        }),
                      total_records: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'The total number of all the records available across pages.',
                        }),
                      ),
                    }).annotate({ description: 'Pagination Object.' }).fields,
                    ...Schema.Struct({
                      registrants: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            ...Schema.Struct({ id: Schema.optionalKey(Schema.String) }).fields,
                            ...Schema.Struct({
                              address: Schema.optionalKey(
                                Schema.String.annotate({ description: "Registrant's address." }),
                              ),
                              city: Schema.optionalKey(
                                Schema.String.annotate({ description: "Registrant's city." }),
                              ),
                              comments: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'A field that allows registrants to provide any questions or comments that they might have.',
                                }),
                              ),
                              country: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                                }),
                              ),
                              custom_questions: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    title: Schema.optionalKey(Schema.String),
                                    value: Schema.optionalKey(Schema.String),
                                  }).annotate({ description: 'Custom Question.' }),
                                ).annotate({ description: 'Custom questions.' }),
                              ),
                              email: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length <= 128, {
                                  expected: 'a string of at most 128 characters',
                                }),
                              ).annotate({
                                description: 'A valid email address of the registrant.',
                              }),
                              first_name: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length <= 64, {
                                  expected: 'a string of at most 64 characters',
                                }),
                              ).annotate({ description: "Registrant's first name." }),
                              industry: Schema.optionalKey(
                                Schema.String.annotate({ description: "Registrant's Industry." }),
                              ),
                              job_title: Schema.optionalKey(
                                Schema.String.annotate({ description: "Registrant's job title." }),
                              ),
                              last_name: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length <= 64, {
                                    expected: 'a string of at most 64 characters',
                                  }),
                                ).annotate({ description: "Registrant's last name." }),
                              ),
                              no_of_employees: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                                }),
                              ),
                              org: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: "Registrant's Organization.",
                                }),
                              ),
                              phone: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: "Registrant's Phone number.",
                                }),
                              ),
                              purchasing_time_frame: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                                }),
                              ),
                              role_in_purchase_process: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                                }),
                              ),
                              state: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: "Registrant's State/Province.",
                                }),
                              ),
                              zip: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: "Registrant's Zip/Postal Code.",
                                }),
                              ),
                            })
                              .annotate({ description: 'Registrant base object.' })
                              .annotate({ description: ' Registrant.' }).fields,
                          }),
                        ).annotate({ description: 'List of Registrant objects' }),
                      ),
                    }).fields,
                  })
                    .annotate({ description: 'List of Recording Registration' })
                    .annotate({ description: 'List of meeting recording registrant' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      next_page_token: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                        }),
                      ),
                      page_count: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'The number of pages returned for the request made.',
                        }),
                      ),
                      page_number: Schema.Number.check(Schema.isInt())
                        .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
                        .annotate({
                          description:
                            '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
                        }),
                      page_size: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isLessThanOrEqualTo(300),
                      )
                        .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
                        .annotate({
                          description: 'The number of records returned with a single API call.',
                        }),
                      total_records: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'The total number of all the records available across pages.',
                        }),
                      ),
                    }).annotate({ description: 'Pagination Object.' }).fields,
                    ...Schema.Struct({
                      registrants: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            ...Schema.Struct({ id: Schema.optionalKey(Schema.String) }).fields,
                            ...Schema.Struct({
                              address: Schema.optionalKey(
                                Schema.String.annotate({ description: "Registrant's address." }),
                              ),
                              city: Schema.optionalKey(
                                Schema.String.annotate({ description: "Registrant's city." }),
                              ),
                              comments: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'A field that allows registrants to provide any questions or comments that they might have.',
                                }),
                              ),
                              country: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                                }),
                              ),
                              custom_questions: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    title: Schema.optionalKey(Schema.String),
                                    value: Schema.optionalKey(Schema.String),
                                  }).annotate({ description: 'Custom Question.' }),
                                ).annotate({ description: 'Custom questions.' }),
                              ),
                              email: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length <= 128, {
                                  expected: 'a string of at most 128 characters',
                                }),
                              ).annotate({
                                description: 'A valid email address of the registrant.',
                              }),
                              first_name: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length <= 64, {
                                  expected: 'a string of at most 64 characters',
                                }),
                              ).annotate({ description: "Registrant's first name." }),
                              industry: Schema.optionalKey(
                                Schema.String.annotate({ description: "Registrant's Industry." }),
                              ),
                              job_title: Schema.optionalKey(
                                Schema.String.annotate({ description: "Registrant's job title." }),
                              ),
                              last_name: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length <= 64, {
                                    expected: 'a string of at most 64 characters',
                                  }),
                                ).annotate({ description: "Registrant's last name." }),
                              ),
                              no_of_employees: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                                }),
                              ),
                              org: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: "Registrant's Organization.",
                                }),
                              ),
                              phone: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: "Registrant's Phone number.",
                                }),
                              ),
                              purchasing_time_frame: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                                }),
                              ),
                              role_in_purchase_process: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                                }),
                              ),
                              state: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: "Registrant's State/Province.",
                                }),
                              ),
                              zip: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: "Registrant's Zip/Postal Code.",
                                }),
                              ),
                            })
                              .annotate({ description: 'Registrant base object.' })
                              .annotate({ description: ' Registrant.' }).fields,
                          }),
                        ).annotate({ description: 'List of Registrant objects' }),
                      ),
                    }).fields,
                  })
                    .annotate({ description: 'List of Recording Registration' })
                    .annotate({ description: 'List of meeting recording registrant' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.Literals(['pending', 'approved', 'denied']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('approved')),
          ),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          page_number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          next_page_token: Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description:
                            '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                        }),
                    ),
                    registrant_id: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Registrant ID' }),
                    ),
                    share_url: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Share URL for the on-demand recording. This includes the “tk” token for the registrant. This is similar to the token that Zoom returns in the URL response to join a registered meeting, for example: `url?tk=xxxx`. Except while the meeting registration token can be used to join the meeting, this token can only be used to watch the recording.',
                      }),
                    ),
                    topic: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Meeting Topic' }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description:
                            '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                        }),
                    ),
                    registrant_id: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Registrant ID' }),
                    ),
                    share_url: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Share URL for the on-demand recording. This includes the “tk” token for the registrant. This is similar to the token that Zoom returns in the URL response to join a registered meeting, for example: `url?tk=xxxx`. Except while the meeting registration token can be used to join the meeting, this token can only be used to watch the recording.',
                      }),
                    ),
                    topic: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Meeting Topic' }),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.optionalKey(
            Schema.String.annotate({ description: "Registrant's address." }),
          ),
          city: Schema.optionalKey(Schema.String.annotate({ description: "Registrant's city." })),
          comments: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A field that allows registrants to provide any questions or comments that they might have.',
            }),
          ),
          country: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
            }),
          ),
          custom_questions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                title: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.String),
              }).annotate({ description: 'Custom Question.' }),
            ).annotate({ description: 'Custom questions.' }),
          ),
          email: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'A valid email address of the registrant.' }),
          first_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: "Registrant's first name." }),
          industry: Schema.optionalKey(
            Schema.String.annotate({ description: "Registrant's Industry." }),
          ),
          job_title: Schema.optionalKey(
            Schema.String.annotate({ description: "Registrant's job title." }),
          ),
          last_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: "Registrant's last name." }),
          ),
          no_of_employees: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
            }),
          ),
          org: Schema.optionalKey(
            Schema.String.annotate({ description: "Registrant's Organization." }),
          ),
          phone: Schema.optionalKey(
            Schema.String.annotate({ description: "Registrant's Phone number." }),
          ),
          purchasing_time_frame: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
            }),
          ),
          role_in_purchase_process: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
            }),
          ),
          state: Schema.optionalKey(
            Schema.String.annotate({ description: "Registrant's State/Province." }),
          ),
          zip: Schema.optionalKey(
            Schema.String.annotate({ description: "Registrant's Zip/Postal Code." }),
          ),
        })
          .annotate({ description: 'Registrant base object.' })
          .annotate({ description: ' Registrant.' }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.optionalKey(
            Schema.String.annotate({ description: "Registrant's address." }),
          ),
          city: Schema.optionalKey(Schema.String.annotate({ description: "Registrant's city." })),
          comments: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A field that allows registrants to provide any questions or comments that they might have.',
            }),
          ),
          country: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
            }),
          ),
          custom_questions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    title: Schema.optionalKey(Schema.String),
                    value: Schema.optionalKey(Schema.String),
                  }).annotate({ description: 'Custom Question.' }),
                ),
              ),
            ).annotate({ description: 'Custom questions.' }),
          ),
          email: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'A valid email address of the registrant.' }),
          first_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: "Registrant's first name." }),
          industry: Schema.optionalKey(
            Schema.String.annotate({ description: "Registrant's Industry." }),
          ),
          job_title: Schema.optionalKey(
            Schema.String.annotate({ description: "Registrant's job title." }),
          ),
          last_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: "Registrant's last name." }),
          ),
          no_of_employees: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
            }),
          ),
          org: Schema.optionalKey(
            Schema.String.annotate({ description: "Registrant's Organization." }),
          ),
          phone: Schema.optionalKey(
            Schema.String.annotate({ description: "Registrant's Phone number." }),
          ),
          purchasing_time_frame: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
            }),
          ),
          role_in_purchase_process: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
            }),
          ),
          state: Schema.optionalKey(
            Schema.String.annotate({ description: "Registrant's State/Province." }),
          ),
          zip: Schema.optionalKey(
            Schema.String.annotate({ description: "Registrant's Zip/Postal Code." }),
          ),
        })
          .annotate({ description: 'Registrant base object.' })
          .annotate({ description: ' Registrant.' }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    custom_questions: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          answers: Schema.optionalKey(
                            Schema.Array(Schema.String).annotate({
                              description:
                                'Answer choices for the question. Can not be used with Short answer type.',
                            }),
                          ),
                          required: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'State whether registrants are required to answer custom questions or not.',
                            }),
                          ),
                          title: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Title of the question.' }),
                          ),
                          type: Schema.optionalKey(
                            Schema.Literals(['short', 'single', 'multiple']).annotate({
                              description: 'The type of registration question and answers.',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'Array of Registrant Custom Questions' }),
                    ),
                    questions: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          field_name: Schema.optionalKey(
                            Schema.Literals([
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
                            ]).annotate({ description: 'Field name.' }),
                          ),
                          required: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'State whether the field is required to be answered by the registrant or not.',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'Array of Registrant Questions' }),
                    ),
                  }).annotate({ description: 'Recording Registrant Questions' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    custom_questions: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          answers: Schema.optionalKey(
                            Schema.Array(Schema.String).annotate({
                              description:
                                'Answer choices for the question. Can not be used with Short answer type.',
                            }),
                          ),
                          required: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'State whether registrants are required to answer custom questions or not.',
                            }),
                          ),
                          title: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Title of the question.' }),
                          ),
                          type: Schema.optionalKey(
                            Schema.Literals(['short', 'single', 'multiple']).annotate({
                              description: 'The type of registration question and answers.',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'Array of Registrant Custom Questions' }),
                    ),
                    questions: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          field_name: Schema.optionalKey(
                            Schema.Literals([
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
                            ]).annotate({ description: 'Field name.' }),
                          ),
                          required: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'State whether the field is required to be answered by the registrant or not.',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'Array of Registrant Questions' }),
                    ),
                  }).annotate({ description: 'Recording Registrant Questions' }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ meetingId: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ meetingId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_questions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                answers: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'Answer choices for the question. Can not be used with Short answer type.',
                  }),
                ),
                required: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'State whether registrants are required to answer custom questions or not.',
                  }),
                ),
                title: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Title of the question.' }),
                ),
                type: Schema.optionalKey(
                  Schema.Literals(['short', 'single', 'multiple']).annotate({
                    description: 'The type of registration question and answers.',
                  }),
                ),
              }),
            ).annotate({ description: 'Array of Registrant Custom Questions' }),
          ),
          questions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                field_name: Schema.optionalKey(
                  Schema.Literals([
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
                  ]).annotate({ description: 'Field name.' }),
                ),
                required: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'State whether the field is required to be answered by the registrant or not.',
                  }),
                ),
              }),
            ).annotate({ description: 'Array of Registrant Questions' }),
          ),
        }).annotate({ description: 'Recording Registrant Questions' }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_questions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    answers: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ).annotate({
                        description:
                          'Answer choices for the question. Can not be used with Short answer type.',
                      }),
                    ),
                    required: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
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
                        .annotate({
                          description:
                            'State whether registrants are required to answer custom questions or not.',
                        }),
                    ),
                    title: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Title of the question.' }),
                    ),
                    type: Schema.optionalKey(
                      Schema.Literals(['short', 'single', 'multiple']).annotate({
                        description: 'The type of registration question and answers.',
                      }),
                    ),
                  }),
                ),
              ),
            ).annotate({ description: 'Array of Registrant Custom Questions' }),
          ),
          questions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    field_name: Schema.optionalKey(
                      Schema.Literals([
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
                      ]).annotate({ description: 'Field name.' }),
                    ),
                    required: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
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
                        .annotate({
                          description:
                            'State whether the field is required to be answered by the registrant or not.',
                        }),
                    ),
                  }),
                ),
              ),
            ).annotate({ description: 'Array of Registrant Questions' }),
          ),
        }).annotate({ description: 'Recording Registrant Questions' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literals(['approve', 'deny']),
          registrants: Schema.optionalKey(
            Schema.Array(Schema.Struct({ id: Schema.optionalKey(Schema.String) })).annotate({
              description: 'List of registrants',
            }),
          ),
        }).annotate({ description: 'Registrant Status' }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literals(['approve', 'deny']),
          registrants: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Struct({ id: Schema.optionalKey(Schema.String) })),
              ),
            ).annotate({ description: 'List of registrants' }),
          ),
        }).annotate({ description: 'Registrant Status' }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    approval_type: Schema.optionalKey(
                      Schema.Literals([0, 1, 2]).annotate({
                        description:
                          'Approval type for the registration.<br>\n`0`- Automatically approve the registration when a user registers.<br>\n`1` - Manually approve or deny the registration of a user.<br>\n`2` - No registration required to view the recording.',
                      }),
                    ),
                    authentication_domains: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Authentication domains.' }),
                    ),
                    authentication_option: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Authentication Options.' }),
                    ),
                    on_demand: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Determine whether registration  isrequired to view the recording.',
                      }),
                    ),
                    password: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 8, {
                          expected: 'a string of at least 8 characters',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 10, {
                          expected: 'a string of at most 10 characters',
                        }),
                      ).annotate({
                        description:
                          'Enable password protection for the recording by setting a password. The password must have a minimum of **eight** characters with a mix of numbers, letters and special characters.<br><br>\n**Note:** If the account owner or the admin has set minimum password strength requirements for recordings via Account Settings, the password value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
                      }),
                    ),
                    recording_authentication: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Only authenticated users can view.',
                      }),
                    ),
                    send_email_to_host: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Send an email to host when someone registers to view the recording. This applies for On-demand recordings only.',
                      }),
                    ),
                    share_recording: Schema.optionalKey(
                      Schema.Literals(['publicly', 'internally', 'none']).annotate({
                        description: 'Determine how the meeting recording is shared.',
                      }),
                    ),
                    show_social_share_buttons: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Show social share buttons on registration page. This applies for On-demand recordings only.',
                      }),
                    ),
                    topic: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Name of the recording.' }),
                    ),
                    viewer_download: Schema.optionalKey(
                      Schema.Boolean.annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    approval_type: Schema.optionalKey(
                      Schema.Literals([0, 1, 2]).annotate({
                        description:
                          'Approval type for the registration.<br>\n`0`- Automatically approve the registration when a user registers.<br>\n`1` - Manually approve or deny the registration of a user.<br>\n`2` - No registration required to view the recording.',
                      }),
                    ),
                    authentication_domains: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Authentication domains.' }),
                    ),
                    authentication_option: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Authentication Options.' }),
                    ),
                    on_demand: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Determine whether registration  isrequired to view the recording.',
                      }),
                    ),
                    password: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 8, {
                          expected: 'a string of at least 8 characters',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 10, {
                          expected: 'a string of at most 10 characters',
                        }),
                      ).annotate({
                        description:
                          'Enable password protection for the recording by setting a password. The password must have a minimum of **eight** characters with a mix of numbers, letters and special characters.<br><br>\n**Note:** If the account owner or the admin has set minimum password strength requirements for recordings via Account Settings, the password value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
                      }),
                    ),
                    recording_authentication: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Only authenticated users can view.',
                      }),
                    ),
                    send_email_to_host: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Send an email to host when someone registers to view the recording. This applies for On-demand recordings only.',
                      }),
                    ),
                    share_recording: Schema.optionalKey(
                      Schema.Literals(['publicly', 'internally', 'none']).annotate({
                        description: 'Determine how the meeting recording is shared.',
                      }),
                    ),
                    show_social_share_buttons: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Show social share buttons on registration page. This applies for On-demand recordings only.',
                      }),
                    ),
                    topic: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Name of the recording.' }),
                    ),
                    viewer_download: Schema.optionalKey(
                      Schema.Boolean.annotate({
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ meetingId: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ meetingId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          approval_type: Schema.optionalKey(
            Schema.Literals([0, 1, 2]).annotate({
              description:
                'Approval type for the registration.<br>\n`0`- Automatically approve the registration when a user registers.<br>\n`1` - Manually approve or deny the registration of a user.<br>\n`2` - No registration required to view the recording.',
            }),
          ),
          authentication_domains: Schema.optionalKey(
            Schema.String.annotate({ description: 'Authentication domains.' }),
          ),
          authentication_option: Schema.optionalKey(
            Schema.String.annotate({ description: 'Authentication Options.' }),
          ),
          on_demand: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Determine whether registration  isrequired to view the recording.',
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 10, {
                expected: 'a string of at most 10 characters',
              }),
            ).annotate({
              description:
                'Enable password protection for the recording by setting a password. The password must have a minimum of **eight** characters with a mix of numbers, letters and special characters.<br><br>\n**Note:** If the account owner or the admin has set minimum password strength requirements for recordings via Account Settings, the password value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
            }),
          ),
          recording_authentication: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Only authenticated users can view.' }),
          ),
          send_email_to_host: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Send an email to host when someone registers to view the recording. This applies for On-demand recordings only.',
            }),
          ),
          share_recording: Schema.optionalKey(
            Schema.Literals(['publicly', 'internally', 'none']).annotate({
              description: 'Determine how the meeting recording is shared.',
            }),
          ),
          show_social_share_buttons: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Show social share buttons on registration page. This applies for On-demand recordings only.',
            }),
          ),
          topic: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the recording.' }),
          ),
          viewer_download: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Determine whether a viewer can download the recording file or not.',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          approval_type: Schema.optionalKey(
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
              .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2])))
              .annotate({
                description:
                  'Approval type for the registration.<br>\n`0`- Automatically approve the registration when a user registers.<br>\n`1` - Manually approve or deny the registration of a user.<br>\n`2` - No registration required to view the recording.',
              }),
          ),
          authentication_domains: Schema.optionalKey(
            Schema.String.annotate({ description: 'Authentication domains.' }),
          ),
          authentication_option: Schema.optionalKey(
            Schema.String.annotate({ description: 'Authentication Options.' }),
          ),
          on_demand: Schema.optionalKey(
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
              .annotate({
                description: 'Determine whether registration  isrequired to view the recording.',
              }),
          ),
          password: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 10, {
                expected: 'a string of at most 10 characters',
              }),
            ).annotate({
              description:
                'Enable password protection for the recording by setting a password. The password must have a minimum of **eight** characters with a mix of numbers, letters and special characters.<br><br>\n**Note:** If the account owner or the admin has set minimum password strength requirements for recordings via Account Settings, the password value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
            }),
          ),
          recording_authentication: Schema.optionalKey(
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
              .annotate({ description: 'Only authenticated users can view.' }),
          ),
          send_email_to_host: Schema.optionalKey(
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
              .annotate({
                description:
                  'Send an email to host when someone registers to view the recording. This applies for On-demand recordings only.',
              }),
          ),
          share_recording: Schema.optionalKey(
            Schema.Literals(['publicly', 'internally', 'none']).annotate({
              description: 'Determine how the meeting recording is shared.',
            }),
          ),
          show_social_share_buttons: Schema.optionalKey(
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
              .annotate({
                description:
                  'Show social share buttons on registration page. This applies for On-demand recordings only.',
              }),
          ),
          topic: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the recording.' }),
          ),
          viewer_download: Schema.optionalKey(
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
              .annotate({
                description: 'Determine whether a viewer can download the recording file or not.',
              }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ meetingId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ action: Schema.optionalKey(Schema.Literal('recover')) }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({ action: Schema.optionalKey(Schema.Literal('recover')) }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ meetingId: Schema.String, recordingId: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literals(['trash', 'delete']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('trash')),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ meetingId: Schema.String, recordingId: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ action: Schema.optionalKey(Schema.Literal('recover')) }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({ action: Schema.optionalKey(Schema.Literal('recover')) }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      next_page_token: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                        }),
                      ),
                      page_count: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'The number of pages returned for the request made.',
                        }),
                      ),
                      page_number: Schema.Number.check(Schema.isInt())
                        .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
                        .annotate({
                          description:
                            '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
                        }),
                      page_size: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isLessThanOrEqualTo(300),
                      )
                        .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
                        .annotate({
                          description: 'The number of records returned with a single API call.',
                        }),
                      total_records: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'The total number of all the records available across pages.',
                        }),
                      ),
                    }).annotate({ description: 'Pagination Object.' }).fields,
                    ...Schema.Struct({
                      registrants: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            ...Schema.Struct({
                              id: Schema.optionalKey(
                                Schema.String.annotate({ description: 'Registrant ID.' }),
                              ),
                            }).fields,
                            ...Schema.Struct({
                              address: Schema.optionalKey(
                                Schema.String.annotate({ description: "Registrant's address." }),
                              ),
                              city: Schema.optionalKey(
                                Schema.String.annotate({ description: "Registrant's city." }),
                              ),
                              comments: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'A field that allows registrants to provide any questions or comments that they might have.',
                                }),
                              ),
                              country: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                                }),
                              ),
                              custom_questions: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    title: Schema.optionalKey(Schema.String),
                                    value: Schema.optionalKey(Schema.String),
                                  }).annotate({ description: 'Custom Question.' }),
                                ).annotate({ description: 'Custom questions.' }),
                              ),
                              email: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length <= 128, {
                                  expected: 'a string of at most 128 characters',
                                }),
                              ).annotate({
                                description: 'A valid email address of the registrant.',
                              }),
                              first_name: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length <= 64, {
                                  expected: 'a string of at most 64 characters',
                                }),
                              ).annotate({ description: "Registrant's first name." }),
                              industry: Schema.optionalKey(
                                Schema.String.annotate({ description: "Registrant's Industry." }),
                              ),
                              job_title: Schema.optionalKey(
                                Schema.String.annotate({ description: "Registrant's job title." }),
                              ),
                              last_name: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length <= 64, {
                                    expected: 'a string of at most 64 characters',
                                  }),
                                ).annotate({ description: "Registrant's last name." }),
                              ),
                              no_of_employees: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                                }),
                              ),
                              org: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: "Registrant's Organization.",
                                }),
                              ),
                              phone: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: "Registrant's Phone number.",
                                }),
                              ),
                              purchasing_time_frame: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                                }),
                              ),
                              role_in_purchase_process: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                                }),
                              ),
                              state: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: "Registrant's State/Province.",
                                }),
                              ),
                              zip: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: "Registrant's Zip/Postal Code.",
                                }),
                              ),
                            })
                              .annotate({ description: 'Registrant base object.' })
                              .annotate({ description: ' Registrant.' }).fields,
                            ...Schema.Struct({
                              create_time: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ).annotate({
                                  description: 'The time at which the registrant registered.',
                                }),
                              ),
                              join_url: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The URL using which an approved registrant can join the webinar.',
                                }),
                              ),
                              status: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "The status of the registrant's registration. <br> `approved`: User has been successfully approved for the webinar.<br> `pending`:  The registration is still pending.<br> `denied`: User has been denied from joining the webinar.",
                                }),
                              ),
                            }).fields,
                          }),
                        ).annotate({ description: 'List of registrant objects.' }),
                      ),
                    }).fields,
                  })
                    .annotate({ description: 'List of users.' })
                    .annotate({ description: 'List of users.' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      next_page_token: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                        }),
                      ),
                      page_count: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'The number of pages returned for the request made.',
                        }),
                      ),
                      page_number: Schema.Number.check(Schema.isInt())
                        .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
                        .annotate({
                          description:
                            '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
                        }),
                      page_size: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isLessThanOrEqualTo(300),
                      )
                        .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
                        .annotate({
                          description: 'The number of records returned with a single API call.',
                        }),
                      total_records: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'The total number of all the records available across pages.',
                        }),
                      ),
                    }).annotate({ description: 'Pagination Object.' }).fields,
                    ...Schema.Struct({
                      registrants: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            ...Schema.Struct({
                              id: Schema.optionalKey(
                                Schema.String.annotate({ description: 'Registrant ID.' }),
                              ),
                            }).fields,
                            ...Schema.Struct({
                              address: Schema.optionalKey(
                                Schema.String.annotate({ description: "Registrant's address." }),
                              ),
                              city: Schema.optionalKey(
                                Schema.String.annotate({ description: "Registrant's city." }),
                              ),
                              comments: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'A field that allows registrants to provide any questions or comments that they might have.',
                                }),
                              ),
                              country: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                                }),
                              ),
                              custom_questions: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    title: Schema.optionalKey(Schema.String),
                                    value: Schema.optionalKey(Schema.String),
                                  }).annotate({ description: 'Custom Question.' }),
                                ).annotate({ description: 'Custom questions.' }),
                              ),
                              email: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length <= 128, {
                                  expected: 'a string of at most 128 characters',
                                }),
                              ).annotate({
                                description: 'A valid email address of the registrant.',
                              }),
                              first_name: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length <= 64, {
                                  expected: 'a string of at most 64 characters',
                                }),
                              ).annotate({ description: "Registrant's first name." }),
                              industry: Schema.optionalKey(
                                Schema.String.annotate({ description: "Registrant's Industry." }),
                              ),
                              job_title: Schema.optionalKey(
                                Schema.String.annotate({ description: "Registrant's job title." }),
                              ),
                              last_name: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length <= 64, {
                                    expected: 'a string of at most 64 characters',
                                  }),
                                ).annotate({ description: "Registrant's last name." }),
                              ),
                              no_of_employees: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                                }),
                              ),
                              org: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: "Registrant's Organization.",
                                }),
                              ),
                              phone: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: "Registrant's Phone number.",
                                }),
                              ),
                              purchasing_time_frame: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                                }),
                              ),
                              role_in_purchase_process: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                                }),
                              ),
                              state: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: "Registrant's State/Province.",
                                }),
                              ),
                              zip: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: "Registrant's Zip/Postal Code.",
                                }),
                              ),
                            })
                              .annotate({ description: 'Registrant base object.' })
                              .annotate({ description: ' Registrant.' }).fields,
                            ...Schema.Struct({
                              create_time: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ).annotate({
                                  description: 'The time at which the registrant registered.',
                                }),
                              ),
                              join_url: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The URL using which an approved registrant can join the webinar.',
                                }),
                              ),
                              status: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "The status of the registrant's registration. <br> `approved`: User has been successfully approved for the webinar.<br> `pending`:  The registration is still pending.<br> `denied`: User has been denied from joining the webinar.",
                                }),
                              ),
                            }).fields,
                          }),
                        ).annotate({ description: 'List of registrant objects.' }),
                      ),
                    }).fields,
                  })
                    .annotate({ description: 'List of users.' })
                    .annotate({ description: 'List of users.' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          occurrence_id: Schema.optionalKey(Schema.String),
          status: Schema.Literals(['pending', 'approved', 'denied']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('approved')),
          ),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          page_number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          next_page_token: Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description:
                            '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                        }),
                    ),
                    join_url: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Unique URL for this registrant to join the meeting. This URL should only be shared with the registrant for whom the API request was made.\nIf the meeting was [created](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meetingcreate) with manual approval type (`approval_type`: 1), the join URL will not be returned in the response.',
                      }),
                    ),
                    registrant_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Unique identifier of the registrant.',
                      }),
                    ),
                    start_time: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The start time for the meeting.' }),
                    ),
                    topic: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Topic of the meeting.' }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description:
                            '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                        }),
                    ),
                    join_url: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Unique URL for this registrant to join the meeting. This URL should only be shared with the registrant for whom the API request was made.\nIf the meeting was [created](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meetingcreate) with manual approval type (`approval_type`: 1), the join URL will not be returned in the response.',
                      }),
                    ),
                    registrant_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Unique identifier of the registrant.',
                      }),
                    ),
                    start_time: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The start time for the meeting.' }),
                    ),
                    topic: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Topic of the meeting.' }),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ occurrence_ids: Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            address: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's address." }),
            ),
            city: Schema.optionalKey(Schema.String.annotate({ description: "Registrant's city." })),
            comments: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A field that allows registrants to provide any questions or comments that they might have.',
              }),
            ),
            country: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
              }),
            ),
            custom_questions: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  title: Schema.optionalKey(Schema.String),
                  value: Schema.optionalKey(Schema.String),
                }).annotate({ description: 'Custom Question.' }),
              ).annotate({ description: 'Custom questions.' }),
            ),
            email: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'A valid email address of the registrant.' }),
            first_name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: "Registrant's first name." }),
            industry: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's Industry." }),
            ),
            job_title: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's job title." }),
            ),
            last_name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 64, {
                  expected: 'a string of at most 64 characters',
                }),
              ).annotate({ description: "Registrant's last name." }),
            ),
            no_of_employees: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
              }),
            ),
            org: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's Organization." }),
            ),
            phone: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's Phone number." }),
            ),
            purchasing_time_frame: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
              }),
            ),
            role_in_purchase_process: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
              }),
            ),
            state: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's State/Province." }),
            ),
            zip: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's Zip/Postal Code." }),
            ),
          }).annotate({ description: 'Registrant base object.' }).fields,
          ...Schema.Struct({
            language: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Registrant's language preference for confirmation  emails. The value can be one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.",
              }),
            ),
          }).fields,
          ...Schema.Struct({ auto_approve: Schema.optionalKey(Schema.Boolean) }).fields,
        }).annotate({ description: ' Registrant.' }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            address: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's address." }),
            ),
            city: Schema.optionalKey(Schema.String.annotate({ description: "Registrant's city." })),
            comments: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A field that allows registrants to provide any questions or comments that they might have.',
              }),
            ),
            country: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
              }),
            ),
            custom_questions: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Struct({
                      title: Schema.optionalKey(Schema.String),
                      value: Schema.optionalKey(Schema.String),
                    }).annotate({ description: 'Custom Question.' }),
                  ),
                ),
              ).annotate({ description: 'Custom questions.' }),
            ),
            email: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'A valid email address of the registrant.' }),
            first_name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: "Registrant's first name." }),
            industry: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's Industry." }),
            ),
            job_title: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's job title." }),
            ),
            last_name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 64, {
                  expected: 'a string of at most 64 characters',
                }),
              ).annotate({ description: "Registrant's last name." }),
            ),
            no_of_employees: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
              }),
            ),
            org: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's Organization." }),
            ),
            phone: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's Phone number." }),
            ),
            purchasing_time_frame: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
              }),
            ),
            role_in_purchase_process: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
              }),
            ),
            state: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's State/Province." }),
            ),
            zip: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's Zip/Postal Code." }),
            ),
          }).annotate({ description: 'Registrant base object.' }).fields,
          ...Schema.Struct({
            language: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Registrant's language preference for confirmation  emails. The value can be one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.",
              }),
            ),
          }).fields,
          ...Schema.Struct({
            auto_approve: Schema.optionalKey(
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
          }).fields,
        }).annotate({ description: ' Registrant.' }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    custom_questions: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          answers: Schema.optionalKey(
                            Schema.Array(Schema.String).annotate({
                              description:
                                'Answer choices for the question. Can not be used for `short` question type as this type of question requires registrants to type out the answer.',
                            }),
                          ),
                          required: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Indicates whether or not the custom question is required to be answered by participants or not.',
                            }),
                          ),
                          title: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Title of the custom question.',
                            }),
                          ),
                          type: Schema.optionalKey(
                            Schema.Literals(['short', 'single']).annotate({
                              description: 'Type of the question being asked.',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'Array of Registrant Custom Questions' }),
                    ),
                    questions: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          field_name: Schema.optionalKey(
                            Schema.Literals([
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
                            ]).annotate({ description: 'Field name of the question.' }),
                          ),
                          required: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Indicates whether or not the displayed fields are required to be filled out by registrants.',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'Array of Registrant Questions' }),
                    ),
                  }).annotate({ description: 'Meeting Registrant Questions' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    custom_questions: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          answers: Schema.optionalKey(
                            Schema.Array(Schema.String).annotate({
                              description:
                                'Answer choices for the question. Can not be used for `short` question type as this type of question requires registrants to type out the answer.',
                            }),
                          ),
                          required: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Indicates whether or not the custom question is required to be answered by participants or not.',
                            }),
                          ),
                          title: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Title of the custom question.',
                            }),
                          ),
                          type: Schema.optionalKey(
                            Schema.Literals(['short', 'single']).annotate({
                              description: 'Type of the question being asked.',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'Array of Registrant Custom Questions' }),
                    ),
                    questions: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          field_name: Schema.optionalKey(
                            Schema.Literals([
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
                            ]).annotate({ description: 'Field name of the question.' }),
                          ),
                          required: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Indicates whether or not the displayed fields are required to be filled out by registrants.',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'Array of Registrant Questions' }),
                    ),
                  }).annotate({ description: 'Meeting Registrant Questions' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_questions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                answers: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'Answer choices for the question. Can not be used for `short` question type as this type of question requires registrants to type out the answer.',
                  }),
                ),
                required: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Indicates whether or not the custom question is required to be answered by participants or not.',
                  }),
                ),
                title: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Title of the custom question.' }),
                ),
                type: Schema.optionalKey(
                  Schema.Literals(['short', 'single']).annotate({
                    description: 'Type of the question being asked.',
                  }),
                ),
              }),
            ).annotate({ description: 'Array of Registrant Custom Questions' }),
          ),
          questions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                field_name: Schema.optionalKey(
                  Schema.Literals([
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
                  ]).annotate({ description: 'Field name of the question.' }),
                ),
                required: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Indicates whether or not the displayed fields are required to be filled out by registrants.',
                  }),
                ),
              }),
            ).annotate({ description: 'Array of Registrant Questions' }),
          ),
        }).annotate({ description: 'Meeting Registrant Questions' }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_questions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    answers: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ).annotate({
                        description:
                          'Answer choices for the question. Can not be used for `short` question type as this type of question requires registrants to type out the answer.',
                      }),
                    ),
                    required: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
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
                        .annotate({
                          description:
                            'Indicates whether or not the custom question is required to be answered by participants or not.',
                        }),
                    ),
                    title: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Title of the custom question.' }),
                    ),
                    type: Schema.optionalKey(
                      Schema.Literals(['short', 'single']).annotate({
                        description: 'Type of the question being asked.',
                      }),
                    ),
                  }),
                ),
              ),
            ).annotate({ description: 'Array of Registrant Custom Questions' }),
          ),
          questions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    field_name: Schema.optionalKey(
                      Schema.Literals([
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
                      ]).annotate({ description: 'Field name of the question.' }),
                    ),
                    required: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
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
                        .annotate({
                          description:
                            'Indicates whether or not the displayed fields are required to be filled out by registrants.',
                        }),
                    ),
                  }),
                ),
              ),
            ).annotate({ description: 'Array of Registrant Questions' }),
          ),
        }).annotate({ description: 'Meeting Registrant Questions' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ occurrence_id: Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literals(['approve', 'cancel', 'deny']).annotate({
            description:
              "Registrant Status:<br>`approve` - Approve registrant.<br>`cancel` - Cancel previously approved registrant's registration.<br>`deny` - Deny registrant.",
          }),
          registrants: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                email: Schema.optionalKey(Schema.String),
                id: Schema.optionalKey(Schema.String),
              }),
            ).annotate({ description: 'List of registrants.' }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literals(['approve', 'cancel', 'deny']).annotate({
            description:
              "Registrant Status:<br>`approve` - Approve registrant.<br>`cancel` - Cancel previously approved registrant's registration.<br>`deny` - Deny registrant.",
          }),
          registrants: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    email: Schema.optionalKey(Schema.String),
                    id: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            ).annotate({ description: 'List of registrants.' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          registrantId: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ occurrence_id: Schema.optionalKey(Schema.String) }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meetingId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(
            Schema.Literals(['end', 'recover']).annotate({
              description:
                '`end` - End a meeting.<br>\n`recover` - [Recover](https://support.zoom.us/hc/en-us/articles/360038297111-Recover-a-deleted-meeting) a deleted meeting.\n',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(
            Schema.Literals(['end', 'recover']).annotate({
              description:
                '`end` - End a meeting.<br>\n`recover` - [Recover](https://support.zoom.us/hc/en-us/articles/360038297111-Recover-a-deleted-meeting) a deleted meeting.\n',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
