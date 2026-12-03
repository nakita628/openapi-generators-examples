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

export const webinarsHandler = new Hono()
  .get(
    '/webinars/:webinarId',
    describeRoute({
      description:
        'Zoom users with a [Webinar Plan](https://zoom.us/webinar) have access to creating and managing Webinars. Webinar allows a host to broadcast a Zoom meeting to up to 10,000 attendees.<br>Use this API to get details of a scheduled webinar.<br><br>\n**Scopes:** `webinar:read:admin` `webinar:read`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>**Prerequisites:**\n* Pro or higher plan with a Webinar Add-on.',
      operationId: 'webinar',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    created_at: '2019-09-13T15:35:00Z',
                    duration: 60,
                    host_id: 'Labcjskdfsjgfg',
                    id: 12345678,
                    join_url: 'https://zoom.us/j/12345678',
                    settings: {
                      allow_multiple_devices: true,
                      alternative_hosts: '',
                      approval_type: 2,
                      attendees_and_panelists_reminder_email_notification: {
                        enable: true,
                        type: 1,
                      },
                      audio: 'both',
                      auto_recording: 'local',
                      close_registration: true,
                      contact_email: 'wonderfulemail@someemail.dsgfdjf',
                      contact_name: 'Wonderful person',
                      email_language: 'en-US',
                      enforce_login: false,
                      enforce_login_domains: '',
                      follow_up_absentees_email_notification: { enable: true, type: 1 },
                      follow_up_attendees_email_notification: { enable: true, type: 1 },
                      global_dial_in_countries: ['US'],
                      global_dial_in_numbers: [
                        {
                          city: 'New York',
                          country: 'US',
                          country_name: 'US',
                          number: '+1 00000',
                          type: 'toll',
                        },
                        {
                          city: 'San Jose',
                          country: 'US',
                          country_name: 'US',
                          number: '+1 111111111',
                          type: 'toll',
                        },
                        {
                          city: 'San Jose',
                          country: 'US',
                          country_name: 'US',
                          number: '+1 11111110',
                          type: 'toll',
                        },
                      ],
                      hd_video: false,
                      host_video: false,
                      on_demand: false,
                      panelists_invitation_email_notification: true,
                      panelists_video: false,
                      practice_session: false,
                      question_answer: true,
                      registrants_confirmation_email: true,
                      registrants_email_notification: true,
                      registrants_restrict_number: 0,
                      show_share_button: true,
                    },
                    start_time: '2019-08-30T22:00:00Z',
                    start_url:
                      'https://zoom.us/s/00000011110?zhghTlUT1Rjd2FXRgh0amxoejNQZ1EiLCJjaWQiOiIifQ.NJ0CXWQ-yhI8Xv01JvxityBtzp3Bt7odMOEG2L8DLmY',
                    timezone: 'America/New_York',
                    topic: 'Test Webinar',
                    type: 5,
                    uuid: 'nWMHAAAAAAAAAAAAAUDP1A==',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      host_email: Type.Optional(
                        Type.String({
                          format: 'email',
                          description: 'Email address of the meeting host.',
                        }),
                      ),
                      host_id: Type.Optional(
                        Type.String({ description: 'ID of the user set as host of webinar.' }),
                      ),
                      id: Type.Optional(
                        Type.Integer({
                          description:
                            'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
                        }),
                      ),
                      uuid: Type.Optional(
                        Type.String({
                          description:
                            "Unique Webinar ID. Each Webinar instance will generate its own Webinar UUID (i.e., after a Webinar ends, a new UUID will be generated for the next instance of the Webinar). You can retrieve a list of UUIDs from past Webinar instances using [this API](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/pastwebinars). Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.\n\n",
                        }),
                      ),
                    }),
                    Type.Object(
                      {
                        agenda: Type.Optional(Type.String({ description: 'Webinar agenda.' })),
                        created_at: Type.Optional(
                          Type.String({ format: 'date-time', description: 'Create time.' }),
                        ),
                        duration: Type.Optional(Type.Integer({ description: 'Webinar duration.' })),
                        join_url: Type.Optional(
                          Type.String({
                            description:
                              'URL to join the Webinar. This URL should only be shared with the users who should be invited to the Webinar.',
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
                        password: Type.Optional(
                          Type.String({
                            maxLength: 10,
                            description:
                              'Webinar passcode. \n\nIf "Require a passcode when scheduling new meetings" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\n\n\n\n\n',
                          }),
                        ),
                        recurrence: Type.Optional(
                          Type.Object(
                            {
                              end_date_time: Type.Optional(
                                Type.String({
                                  format: 'date-time',
                                  description:
                                    'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                                }),
                              ),
                              end_times: Type.Optional(
                                Type.Integer({
                                  maximum: 365,
                                  description:
                                    'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
                                  default: 1,
                                }),
                              ),
                              monthly_day: Type.Optional(
                                Type.Integer({
                                  description:
                                    "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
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
                                      "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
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
                                      "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                                  },
                                ),
                              ),
                              repeat_interval: Type.Optional(
                                Type.Integer({
                                  description:
                                    'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
                                }),
                              ),
                              type: Type.Union(
                                [Type.Literal(1), Type.Literal(2), Type.Literal(3)],
                                {
                                  description:
                                    'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
                                },
                              ),
                              weekly_days: Type.Optional(
                                Type.String({
                                  description:
                                    'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
                                }),
                              ),
                            },
                            {
                              description:
                                'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
                            },
                          ),
                        ),
                        settings: Type.Optional(
                          Type.Object(
                            {
                              allow_multiple_devices: Type.Optional(
                                Type.Boolean({
                                  description: 'Allow attendees to join from multiple devices.',
                                }),
                              ),
                              alternative_hosts: Type.Optional(
                                Type.String({
                                  description:
                                    'Alternative host emails or IDs. Multiple values separated by comma.',
                                }),
                              ),
                              approval_type: Type.Optional(
                                Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
                                  description:
                                    '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                                  default: 2,
                                }),
                              ),
                              attendees_and_panelists_reminder_email_notification: Type.Optional(
                                Type.Object(
                                  {
                                    enable: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
                                      }),
                                    ),
                                    type: Type.Optional(
                                      Type.Union(
                                        [
                                          Type.Literal(0),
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
                                            '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
                                        },
                                      ),
                                    ),
                                  },
                                  {
                                    description: 'Send reminder email to attendees and panelists.',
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
                                      'Determine how participants can join the audio portion of the webinar.',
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
                              authentication_name: Type.Optional(
                                Type.String({
                                  description:
                                    'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                                }),
                              ),
                              authentication_option: Type.Optional(
                                Type.String({ description: 'Webinar authentication option id.' }),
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
                              close_registration: Type.Optional(
                                Type.Boolean({
                                  description: 'Close registration after event date.',
                                }),
                              ),
                              contact_email: Type.Optional(
                                Type.String({ description: 'Contact email for registration' }),
                              ),
                              contact_name: Type.Optional(
                                Type.String({ description: 'Contact name for registration' }),
                              ),
                              email_language: Type.Optional(
                                Type.String({
                                  description:
                                    'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
                                }),
                              ),
                              enforce_login: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
                                }),
                              ),
                              enforce_login_domains: Type.Optional(
                                Type.String({
                                  description:
                                    'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
                                }),
                              ),
                              follow_up_absentees_email_notification: Type.Optional(
                                Type.Object(
                                  {
                                    enable: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
                                      }),
                                    ),
                                    type: Type.Optional(
                                      Type.Union(
                                        [
                                          Type.Literal(0),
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
                                            '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                                        },
                                      ),
                                    ),
                                  },
                                  { description: 'Send follow-up email to absentees.' },
                                ),
                              ),
                              follow_up_attendees_email_notification: Type.Optional(
                                Type.Object(
                                  {
                                    enable: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
                                      }),
                                    ),
                                    type: Type.Optional(
                                      Type.Union(
                                        [
                                          Type.Literal(0),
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
                                            '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                                        },
                                      ),
                                    ),
                                  },
                                  { description: 'Send follow-up email to attendees.' },
                                ),
                              ),
                              global_dial_in_countries: Type.Optional(
                                Type.Array(Type.String(), {
                                  description: 'List of global dial-in countries',
                                }),
                              ),
                              hd_video: Type.Optional(
                                Type.Boolean({
                                  description: 'Default to HD video.',
                                  default: false,
                                }),
                              ),
                              host_video: Type.Optional(
                                Type.Boolean({
                                  description: 'Start video when host joins webinar.',
                                }),
                              ),
                              meeting_authentication: Type.Optional(
                                Type.Boolean({
                                  description: '`true`- Only authenticated users can join Webinar.',
                                }),
                              ),
                              notify_registrants: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Send notification email to registrants when the host updates a webinar.',
                                }),
                              ),
                              on_demand: Type.Optional(
                                Type.Boolean({
                                  description: 'Make the webinar on-demand',
                                  default: false,
                                }),
                              ),
                              panelists_invitation_email_notification: Type.Optional(
                                Type.Boolean({
                                  description:
                                    '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
                                }),
                              ),
                              panelists_video: Type.Optional(
                                Type.Boolean({
                                  description: 'Start video when panelists join webinar.',
                                }),
                              ),
                              post_webinar_survey: Type.Optional(
                                Type.Boolean({
                                  description:
                                    "Zoom will open a survey page in attendees' browsers after leaving the webinar",
                                }),
                              ),
                              practice_session: Type.Optional(
                                Type.Boolean({
                                  description: 'Enable practice session.',
                                  default: false,
                                }),
                              ),
                              question_and_answer: Type.Optional(
                                Type.Object(
                                  {
                                    allow_anonymous_questions: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
                                      }),
                                    ),
                                    answer_questions: Type.Optional(
                                      Type.Union([Type.Literal('only'), Type.Literal('all')], {
                                        description:
                                          'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
                                      }),
                                    ),
                                    attendees_can_comment: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
                                      }),
                                    ),
                                    attendees_can_upvote: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
                                      }),
                                    ),
                                    enable: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
                                      }),
                                    ),
                                  },
                                  {
                                    description:
                                      "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
                                  },
                                ),
                              ),
                              registrants_confirmation_email: Type.Optional(
                                Type.Boolean({
                                  description: 'Send confirmation email to registrants',
                                }),
                              ),
                              registrants_email_notification: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                                }),
                              ),
                              registrants_restrict_number: Type.Optional(
                                Type.Integer({
                                  minimum: 0,
                                  maximum: 20000,
                                  description:
                                    'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
                                  default: 0,
                                }),
                              ),
                              registration_type: Type.Optional(
                                Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
                                  description:
                                    'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
                                  default: 1,
                                }),
                              ),
                              show_share_button: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Show social share buttons on the registration page.',
                                }),
                              ),
                              survey_url: Type.Optional(
                                Type.String({ description: 'Survey url for post webinar survey' }),
                              ),
                            },
                            { description: 'Webinar settings.' },
                          ),
                        ),
                        start_time: Type.Optional(
                          Type.String({
                            format: 'date-time',
                            description: 'Webinar start time in GMT/UTC.',
                          }),
                        ),
                        start_url: Type.Optional(
                          Type.String({
                            description:
                              '<br><aside>The <code>start_url</code> of a Webinar is a URL using which a host or an alternative host can start the Webinar. This URL should only be used by the host of the meeting and should not be shared with anyone other than the host of the Webinar. \n\nThe expiration time for the <code>start_url</code> field listed in the response of [Create a Webinar API](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinarcreate) is two hours for all regular users. \n\t\nFor users created using the <code>custCreate</code> option via the [Create Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usercreate) API, the expiration time of the <code>start_url</code> field is 90 days.\n\t\nFor security reasons, to retrieve the latest value for the <code>start_url</code> field programmatically (after expiry), you must call the [Retrieve a Webinar API](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinar) and refer to the value of the <code>start_url</code> field in the response.</aside><br><br><br>',
                          }),
                        ),
                        timezone: Type.Optional(
                          Type.String({ description: 'Time zone to format start_time.' }),
                        ),
                        topic: Type.Optional(
                          Type.String({ maxLength: 200, description: 'Webinar topic.' }),
                        ),
                        tracking_fields: Type.Optional(
                          Type.Array(
                            Type.Object({
                              field: Type.Optional(
                                Type.String({ description: 'Tracking fields type' }),
                              ),
                              value: Type.Optional(
                                Type.String({ description: 'Tracking fields value' }),
                              ),
                            }),
                            { description: 'Tracking fields' },
                          ),
                        ),
                        type: Type.Optional(
                          Type.Union([Type.Literal(5), Type.Literal(6), Type.Literal(9)], {
                            description:
                              'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
                            default: 5,
                          }),
                        ),
                      },
                      { description: 'Webinar object.' },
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
                      host_email: Type.Optional(
                        Type.String({
                          format: 'email',
                          description: 'Email address of the meeting host.',
                        }),
                      ),
                      host_id: Type.Optional(
                        Type.String({ description: 'ID of the user set as host of webinar.' }),
                      ),
                      id: Type.Optional(
                        Type.Integer({
                          description:
                            'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
                        }),
                      ),
                      uuid: Type.Optional(
                        Type.String({
                          description:
                            "Unique Webinar ID. Each Webinar instance will generate its own Webinar UUID (i.e., after a Webinar ends, a new UUID will be generated for the next instance of the Webinar). You can retrieve a list of UUIDs from past Webinar instances using [this API](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/pastwebinars). Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.\n\n",
                        }),
                      ),
                    }),
                    Type.Object(
                      {
                        agenda: Type.Optional(Type.String({ description: 'Webinar agenda.' })),
                        created_at: Type.Optional(
                          Type.String({ format: 'date-time', description: 'Create time.' }),
                        ),
                        duration: Type.Optional(Type.Integer({ description: 'Webinar duration.' })),
                        join_url: Type.Optional(
                          Type.String({
                            description:
                              'URL to join the Webinar. This URL should only be shared with the users who should be invited to the Webinar.',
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
                        password: Type.Optional(
                          Type.String({
                            maxLength: 10,
                            description:
                              'Webinar passcode. \n\nIf "Require a passcode when scheduling new meetings" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\n\n\n\n\n',
                          }),
                        ),
                        recurrence: Type.Optional(
                          Type.Object(
                            {
                              end_date_time: Type.Optional(
                                Type.String({
                                  format: 'date-time',
                                  description:
                                    'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                                }),
                              ),
                              end_times: Type.Optional(
                                Type.Integer({
                                  maximum: 365,
                                  description:
                                    'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
                                  default: 1,
                                }),
                              ),
                              monthly_day: Type.Optional(
                                Type.Integer({
                                  description:
                                    "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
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
                                      "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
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
                                      "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                                  },
                                ),
                              ),
                              repeat_interval: Type.Optional(
                                Type.Integer({
                                  description:
                                    'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
                                }),
                              ),
                              type: Type.Union(
                                [Type.Literal(1), Type.Literal(2), Type.Literal(3)],
                                {
                                  description:
                                    'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
                                },
                              ),
                              weekly_days: Type.Optional(
                                Type.String({
                                  description:
                                    'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
                                }),
                              ),
                            },
                            {
                              description:
                                'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
                            },
                          ),
                        ),
                        settings: Type.Optional(
                          Type.Object(
                            {
                              allow_multiple_devices: Type.Optional(
                                Type.Boolean({
                                  description: 'Allow attendees to join from multiple devices.',
                                }),
                              ),
                              alternative_hosts: Type.Optional(
                                Type.String({
                                  description:
                                    'Alternative host emails or IDs. Multiple values separated by comma.',
                                }),
                              ),
                              approval_type: Type.Optional(
                                Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
                                  description:
                                    '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                                  default: 2,
                                }),
                              ),
                              attendees_and_panelists_reminder_email_notification: Type.Optional(
                                Type.Object(
                                  {
                                    enable: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
                                      }),
                                    ),
                                    type: Type.Optional(
                                      Type.Union(
                                        [
                                          Type.Literal(0),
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
                                            '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
                                        },
                                      ),
                                    ),
                                  },
                                  {
                                    description: 'Send reminder email to attendees and panelists.',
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
                                      'Determine how participants can join the audio portion of the webinar.',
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
                              authentication_name: Type.Optional(
                                Type.String({
                                  description:
                                    'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                                }),
                              ),
                              authentication_option: Type.Optional(
                                Type.String({ description: 'Webinar authentication option id.' }),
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
                              close_registration: Type.Optional(
                                Type.Boolean({
                                  description: 'Close registration after event date.',
                                }),
                              ),
                              contact_email: Type.Optional(
                                Type.String({ description: 'Contact email for registration' }),
                              ),
                              contact_name: Type.Optional(
                                Type.String({ description: 'Contact name for registration' }),
                              ),
                              email_language: Type.Optional(
                                Type.String({
                                  description:
                                    'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
                                }),
                              ),
                              enforce_login: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
                                }),
                              ),
                              enforce_login_domains: Type.Optional(
                                Type.String({
                                  description:
                                    'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
                                }),
                              ),
                              follow_up_absentees_email_notification: Type.Optional(
                                Type.Object(
                                  {
                                    enable: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
                                      }),
                                    ),
                                    type: Type.Optional(
                                      Type.Union(
                                        [
                                          Type.Literal(0),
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
                                            '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                                        },
                                      ),
                                    ),
                                  },
                                  { description: 'Send follow-up email to absentees.' },
                                ),
                              ),
                              follow_up_attendees_email_notification: Type.Optional(
                                Type.Object(
                                  {
                                    enable: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
                                      }),
                                    ),
                                    type: Type.Optional(
                                      Type.Union(
                                        [
                                          Type.Literal(0),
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
                                            '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                                        },
                                      ),
                                    ),
                                  },
                                  { description: 'Send follow-up email to attendees.' },
                                ),
                              ),
                              global_dial_in_countries: Type.Optional(
                                Type.Array(Type.String(), {
                                  description: 'List of global dial-in countries',
                                }),
                              ),
                              hd_video: Type.Optional(
                                Type.Boolean({
                                  description: 'Default to HD video.',
                                  default: false,
                                }),
                              ),
                              host_video: Type.Optional(
                                Type.Boolean({
                                  description: 'Start video when host joins webinar.',
                                }),
                              ),
                              meeting_authentication: Type.Optional(
                                Type.Boolean({
                                  description: '`true`- Only authenticated users can join Webinar.',
                                }),
                              ),
                              notify_registrants: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Send notification email to registrants when the host updates a webinar.',
                                }),
                              ),
                              on_demand: Type.Optional(
                                Type.Boolean({
                                  description: 'Make the webinar on-demand',
                                  default: false,
                                }),
                              ),
                              panelists_invitation_email_notification: Type.Optional(
                                Type.Boolean({
                                  description:
                                    '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
                                }),
                              ),
                              panelists_video: Type.Optional(
                                Type.Boolean({
                                  description: 'Start video when panelists join webinar.',
                                }),
                              ),
                              post_webinar_survey: Type.Optional(
                                Type.Boolean({
                                  description:
                                    "Zoom will open a survey page in attendees' browsers after leaving the webinar",
                                }),
                              ),
                              practice_session: Type.Optional(
                                Type.Boolean({
                                  description: 'Enable practice session.',
                                  default: false,
                                }),
                              ),
                              question_and_answer: Type.Optional(
                                Type.Object(
                                  {
                                    allow_anonymous_questions: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
                                      }),
                                    ),
                                    answer_questions: Type.Optional(
                                      Type.Union([Type.Literal('only'), Type.Literal('all')], {
                                        description:
                                          'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
                                      }),
                                    ),
                                    attendees_can_comment: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
                                      }),
                                    ),
                                    attendees_can_upvote: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
                                      }),
                                    ),
                                    enable: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
                                      }),
                                    ),
                                  },
                                  {
                                    description:
                                      "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
                                  },
                                ),
                              ),
                              registrants_confirmation_email: Type.Optional(
                                Type.Boolean({
                                  description: 'Send confirmation email to registrants',
                                }),
                              ),
                              registrants_email_notification: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                                }),
                              ),
                              registrants_restrict_number: Type.Optional(
                                Type.Integer({
                                  minimum: 0,
                                  maximum: 20000,
                                  description:
                                    'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
                                  default: 0,
                                }),
                              ),
                              registration_type: Type.Optional(
                                Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
                                  description:
                                    'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
                                  default: 1,
                                }),
                              ),
                              show_share_button: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Show social share buttons on the registration page.',
                                }),
                              ),
                              survey_url: Type.Optional(
                                Type.String({ description: 'Survey url for post webinar survey' }),
                              ),
                            },
                            { description: 'Webinar settings.' },
                          ),
                        ),
                        start_time: Type.Optional(
                          Type.String({
                            format: 'date-time',
                            description: 'Webinar start time in GMT/UTC.',
                          }),
                        ),
                        start_url: Type.Optional(
                          Type.String({
                            description:
                              '<br><aside>The <code>start_url</code> of a Webinar is a URL using which a host or an alternative host can start the Webinar. This URL should only be used by the host of the meeting and should not be shared with anyone other than the host of the Webinar. \n\nThe expiration time for the <code>start_url</code> field listed in the response of [Create a Webinar API](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinarcreate) is two hours for all regular users. \n\t\nFor users created using the <code>custCreate</code> option via the [Create Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usercreate) API, the expiration time of the <code>start_url</code> field is 90 days.\n\t\nFor security reasons, to retrieve the latest value for the <code>start_url</code> field programmatically (after expiry), you must call the [Retrieve a Webinar API](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinar) and refer to the value of the <code>start_url</code> field in the response.</aside><br><br><br>',
                          }),
                        ),
                        timezone: Type.Optional(
                          Type.String({ description: 'Time zone to format start_time.' }),
                        ),
                        topic: Type.Optional(
                          Type.String({ maxLength: 200, description: 'Webinar topic.' }),
                        ),
                        tracking_fields: Type.Optional(
                          Type.Array(
                            Type.Object({
                              field: Type.Optional(
                                Type.String({ description: 'Tracking fields type' }),
                              ),
                              value: Type.Optional(
                                Type.String({ description: 'Tracking fields value' }),
                              ),
                            }),
                            { description: 'Tracking fields' },
                          ),
                        ),
                        type: Type.Optional(
                          Type.Union([Type.Literal(5), Type.Literal(6), Type.Literal(9)], {
                            description:
                              'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
                            default: 5,
                          }),
                        ),
                      },
                      { description: 'Webinar object.' },
                    ),
                  ]),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nSuccess',
        },
        '300': { description: '**HTTP Status Code:** `300`<br>Invalid webinar ID.' },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\nBad request<br>\n**Error Code:** `1010`<br>\nUser does not belong to this account:{accountId}.<br>',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\nWebinar not found.<br>\n**Error Code:** `1001`<br>\nUser {userId} does not exist or does not belong to this account.<br>\n**Error Code:** `3001`<br>\nWebinar {webinarId} not found or has expired.<br>',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get a webinar',
      tags: ['Webinars'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          webinarId: Codec(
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
    '/webinars/:webinarId',
    describeRoute({
      description:
        'Delete a Webinar.<br><br>\n**Scopes:** `webinar:write:admin` `webinar:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites:**<br>\n* Pro or higher plan with a Webinar Add-on.',
      operationId: 'webinarDelete',
      responses: {
        '200': { description: '**HTTP Status Code:** `200`<br>\nSuccess' },
        '204': { description: '**HTTP Status Code:** `204`<br>\nWebinar deleted.' },
        '300': { description: '**HTTP Status Code:** `300`<br>Invalid webinar ID.' },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\nBad request<br>\n**Error Code:** `1010`<br>\nUser does not belong to this account:{accountId}.<br>\n**Error Code:** `3002`<br>\nSorry, you cannot delete this webinar since it is in progress.<br>\n**Error Code:** `3003`<br>\nYou are not the webinar host.<br>\n**Error Code:** `3007`<br>\nSorry, you cannot delete this webinar since it has ended.<br>\n**Error Code:** `3018`<br>\nNot allowed to delete PMI.<br>\n**Error Code:** `3037`<br>\nNot allowed to delete PAC.<br>',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\nWebinar not found.<br>\n**Error Code:** `1001`<br>\nUser {userId} does not exist or does not belong to this account.<br>\n**Error Code:** `3001`<br>\nWebinar {webinarId} not found or has expired.<br>',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Delete a webinar',
      tags: ['Webinars'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          webinarId: Codec(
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
          cancel_webinar_reminder: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webinars/:webinarId',
    describeRoute({
      description:
        'Zoom users with a [Webinar Plan](https://zoom.us/webinar) have access to creating and managing Webinars. Webinar allows a host to broadcast a Zoom meeting to up to 10,000 attendees.<br>\nUse this API to make updates to a scheduled Webinar.<br><br>\n**Scopes:** `webinar:write:admin` `webinar:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites:**<br>\n* Pro or higher plan with a Webinar Add-on.',
      operationId: 'webinarUpdate',
      responses: {
        '200': {
          description:
            '**HTTP Status Code:** `200`<br>\nWebinar subscription plan is missing. Enable webinar for this user once the subscription is added:{userId}.',
        },
        '204': { description: '**HTTP Status Code:** `204`<br>\nWebinar updated.' },
        '300': {
          description:
            '**HTTP Status Code:** `300`<br>Invalid webinar Id.<br>\nInvalid recurrence settings.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\nBad request<br>\n**Error Code:** `1010`<br>\nUser does not belong to this account:{accountId}.<br>\n**Error Code:** `3003`<br>\nYou are not the meeting host.<br>',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\nWebinar not found.<br>\n**Error Code:** `1001`<br>\nUser {userId} does not exist or does not belong to this account.<br>\n**Error Code:** `3001`<br>\nWebinar {webinarId} not found or has expired.<br>',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Update a webinar',
      tags: ['Webinars'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          webinarId: Codec(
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
        Type.Object(
          {
            agenda: Type.Optional(Type.String({ description: 'Webinar description.' })),
            duration: Type.Optional(
              Type.Integer({
                description: 'Webinar duration (minutes). Used for scheduled webinar only.',
              }),
            ),
            password: Type.Optional(
              Type.String({
                maxLength: 10,
                description:
                  '[Webinar passcode](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords). By default, passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ * !] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\nIf "**Require a passcode when scheduling new meetings**" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n\n\n\n\n\n\n\n',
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
                        description: 'Allow attendees to join from multiple devices.',
                      }),
                    ),
                    alternative_hosts: Type.Optional(
                      Type.String({
                        description:
                          'Alternative host emails or IDs. Multiple values separated by comma.',
                      }),
                    ),
                    approval_type: Type.Optional(
                      Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
                        description:
                          '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                        default: 2,
                      }),
                    ),
                    attendees_and_panelists_reminder_email_notification: Type.Optional(
                      Type.Object(
                        {
                          enable: Type.Optional(
                            Type.Boolean({
                              description:
                                '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
                            }),
                          ),
                          type: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal(0),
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
                                  '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
                              },
                            ),
                          ),
                        },
                        { description: 'Send reminder email to attendees and panelists.' },
                      ),
                    ),
                    audio: Type.Optional(
                      Type.Union(
                        [Type.Literal('both'), Type.Literal('telephony'), Type.Literal('voip')],
                        {
                          description:
                            'Determine how participants can join the audio portion of the webinar.',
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
                    authentication_name: Type.Optional(
                      Type.String({
                        description:
                          'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                      }),
                    ),
                    authentication_option: Type.Optional(
                      Type.String({ description: 'Webinar authentication option id.' }),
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
                    close_registration: Type.Optional(
                      Type.Boolean({ description: 'Close registration after event date.' }),
                    ),
                    contact_email: Type.Optional(
                      Type.String({ description: 'Contact email for registration' }),
                    ),
                    contact_name: Type.Optional(
                      Type.String({ description: 'Contact name for registration' }),
                    ),
                    email_language: Type.Optional(
                      Type.String({
                        description:
                          'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
                      }),
                    ),
                    enforce_login: Type.Optional(
                      Type.Boolean({
                        description:
                          'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
                      }),
                    ),
                    enforce_login_domains: Type.Optional(
                      Type.String({
                        description:
                          'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
                      }),
                    ),
                    follow_up_absentees_email_notification: Type.Optional(
                      Type.Object(
                        {
                          enable: Type.Optional(
                            Type.Boolean({
                              description:
                                '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
                            }),
                          ),
                          type: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal(0),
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
                                  '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                              },
                            ),
                          ),
                        },
                        { description: 'Send follow-up email to absentees.' },
                      ),
                    ),
                    follow_up_attendees_email_notification: Type.Optional(
                      Type.Object(
                        {
                          enable: Type.Optional(
                            Type.Boolean({
                              description:
                                '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
                            }),
                          ),
                          type: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal(0),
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
                                  '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                              },
                            ),
                          ),
                        },
                        { description: 'Send follow-up email to attendees.' },
                      ),
                    ),
                    global_dial_in_countries: Type.Optional(
                      Type.Array(Type.String(), {
                        description: 'List of global dial-in countries',
                      }),
                    ),
                    hd_video: Type.Optional(
                      Type.Boolean({ description: 'Default to HD video.', default: false }),
                    ),
                    host_video: Type.Optional(
                      Type.Boolean({ description: 'Start video when host joins webinar.' }),
                    ),
                    meeting_authentication: Type.Optional(
                      Type.Boolean({
                        description: '`true`- Only authenticated users can join Webinar.',
                      }),
                    ),
                    notify_registrants: Type.Optional(
                      Type.Boolean({
                        description:
                          'Send notification email to registrants when the host updates a webinar.',
                      }),
                    ),
                    on_demand: Type.Optional(
                      Type.Boolean({ description: 'Make the webinar on-demand', default: false }),
                    ),
                    panelists_invitation_email_notification: Type.Optional(
                      Type.Boolean({
                        description:
                          '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
                      }),
                    ),
                    panelists_video: Type.Optional(
                      Type.Boolean({ description: 'Start video when panelists join webinar.' }),
                    ),
                    post_webinar_survey: Type.Optional(
                      Type.Boolean({
                        description:
                          "Zoom will open a survey page in attendees' browsers after leaving the webinar",
                      }),
                    ),
                    practice_session: Type.Optional(
                      Type.Boolean({ description: 'Enable practice session.', default: false }),
                    ),
                    question_and_answer: Type.Optional(
                      Type.Object(
                        {
                          allow_anonymous_questions: Type.Optional(
                            Type.Boolean({
                              description:
                                '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
                            }),
                          ),
                          answer_questions: Type.Optional(
                            Type.Union([Type.Literal('only'), Type.Literal('all')], {
                              description:
                                'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
                            }),
                          ),
                          attendees_can_comment: Type.Optional(
                            Type.Boolean({
                              description:
                                '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
                            }),
                          ),
                          attendees_can_upvote: Type.Optional(
                            Type.Boolean({
                              description:
                                '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
                            }),
                          ),
                          enable: Type.Optional(
                            Type.Boolean({
                              description:
                                "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
                            }),
                          ),
                        },
                        {
                          description:
                            "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
                        },
                      ),
                    ),
                    registrants_confirmation_email: Type.Optional(
                      Type.Boolean({ description: 'Send confirmation email to registrants' }),
                    ),
                    registrants_email_notification: Type.Optional(
                      Type.Boolean({
                        description:
                          'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                      }),
                    ),
                    registrants_restrict_number: Type.Optional(
                      Type.Integer({
                        minimum: 0,
                        maximum: 20000,
                        description:
                          'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
                        default: 0,
                      }),
                    ),
                    registration_type: Type.Optional(
                      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
                        description:
                          'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
                        default: 1,
                      }),
                    ),
                    show_share_button: Type.Optional(
                      Type.Boolean({
                        description: 'Show social share buttons on the registration page.',
                      }),
                    ),
                    survey_url: Type.Optional(
                      Type.String({ description: 'Survey url for post webinar survey' }),
                    ),
                  },
                  { description: 'Webinar settings.' },
                ),
                Type.Object({
                  registrants_confirmation_email: Type.Optional(
                    Type.Boolean({ description: 'Send confirmation email to registrants.' }),
                  ),
                }),
              ]),
            ),
            start_time: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  "Webinar start time, in the format \"yyyy-MM-dd'T'HH:mm:ss'Z'.\" Should be in GMT time. In the format \"yyyy-MM-dd'T'HH:mm:ss.\" This should be in local time and the timezone should be specified. Only used for scheduled webinars and recurring webinars with a fixed time.",
              }),
            ),
            timezone: Type.Optional(
              Type.String({
                description:
                  'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
              }),
            ),
            topic: Type.Optional(Type.String({ description: 'Webinar topic.' })),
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
              Type.Union([Type.Literal(5), Type.Literal(6), Type.Literal(9)], {
                description:
                  'Webinar Types:<br>`5` - webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
                default: 5,
              }),
            ),
          },
          { description: 'Base webinar object for sessions.' },
        ),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            agenda: Type.Optional(Type.String({ description: 'Webinar description.' })),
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
                  '[Webinar passcode](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords). By default, passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ * !] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\nIf "**Require a passcode when scheduling new meetings**" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n\n\n\n\n\n\n\n',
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
                          'Alternative host emails or IDs. Multiple values separated by comma.',
                      }),
                    ),
                    approval_type: Type.Optional(
                      Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
                        description:
                          '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                        default: 2,
                      }),
                    ),
                    attendees_and_panelists_reminder_email_notification: Type.Optional(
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
                          type: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal(0),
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
                                  '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
                              },
                            ),
                          ),
                        },
                        { description: 'Send reminder email to attendees and panelists.' },
                      ),
                    ),
                    audio: Type.Optional(
                      Type.Union(
                        [Type.Literal('both'), Type.Literal('telephony'), Type.Literal('voip')],
                        {
                          description:
                            'Determine how participants can join the audio portion of the webinar.',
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
                    authentication_name: Type.Optional(
                      Type.String({
                        description:
                          'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                      }),
                    ),
                    authentication_option: Type.Optional(
                      Type.String({ description: 'Webinar authentication option id.' }),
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
                    close_registration: Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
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
                    email_language: Type.Optional(
                      Type.String({
                        description:
                          'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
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
                          'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
                      }),
                    ),
                    follow_up_absentees_email_notification: Type.Optional(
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
                          type: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal(0),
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
                                  '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                              },
                            ),
                          ),
                        },
                        { description: 'Send follow-up email to absentees.' },
                      ),
                    ),
                    follow_up_attendees_email_notification: Type.Optional(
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
                          type: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal(0),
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
                                  '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                              },
                            ),
                          ),
                        },
                        { description: 'Send follow-up email to attendees.' },
                      ),
                    ),
                    global_dial_in_countries: Type.Optional(
                      Type.Array(Type.String(), {
                        description: 'List of global dial-in countries',
                      }),
                    ),
                    hd_video: Type.Optional(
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
                    notify_registrants: Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    ),
                    on_demand: Type.Optional(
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
                    panelists_invitation_email_notification: Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    ),
                    panelists_video: Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    ),
                    post_webinar_survey: Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    ),
                    practice_session: Type.Optional(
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
                    question_and_answer: Type.Optional(
                      Type.Object(
                        {
                          allow_anonymous_questions: Type.Optional(
                            Codec(
                              Type.String({
                                pattern:
                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                              }),
                            )
                              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                              .Encode((value) => (value ? 'true' : 'false')),
                          ),
                          answer_questions: Type.Optional(
                            Type.Union([Type.Literal('only'), Type.Literal('all')], {
                              description:
                                'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
                            }),
                          ),
                          attendees_can_comment: Type.Optional(
                            Codec(
                              Type.String({
                                pattern:
                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                              }),
                            )
                              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                              .Encode((value) => (value ? 'true' : 'false')),
                          ),
                          attendees_can_upvote: Type.Optional(
                            Codec(
                              Type.String({
                                pattern:
                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                              }),
                            )
                              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                              .Encode((value) => (value ? 'true' : 'false')),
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
                        },
                        {
                          description:
                            "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
                        },
                      ),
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
                    registrants_restrict_number: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.Refine(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                            (value) => Number(value) >= 0,
                            () => 'must be >= 0',
                          ),
                          (value) => Number(value) <= 20000,
                          () => 'must be <= 20000',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    registration_type: Type.Optional(
                      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
                        description:
                          'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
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
                    survey_url: Type.Optional(
                      Type.String({ description: 'Survey url for post webinar survey' }),
                    ),
                  },
                  { description: 'Webinar settings.' },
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
                  "Webinar start time, in the format \"yyyy-MM-dd'T'HH:mm:ss'Z'.\" Should be in GMT time. In the format \"yyyy-MM-dd'T'HH:mm:ss.\" This should be in local time and the timezone should be specified. Only used for scheduled webinars and recurring webinars with a fixed time.",
              }),
            ),
            timezone: Type.Optional(
              Type.String({
                description:
                  'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
              }),
            ),
            topic: Type.Optional(Type.String({ description: 'Webinar topic.' })),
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
              Type.Union([Type.Literal(5), Type.Literal(6), Type.Literal(9)], {
                description:
                  'Webinar Types:<br>`5` - webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
                default: 5,
              }),
            ),
          },
          { description: 'Base webinar object for sessions.' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webinars/:webinarId/batch_registrants',
    describeRoute({
      description:
        'Use this API to register up to 30 registrants at once for a scheduled webinar that requires [registration](https://support.zoom.us/hc/en-us/articles/204619915-Scheduling-a-webinar-with-registration). <br>\n\n**Prerequisites:**<br>\n* The webinar host must be a Licensed user.\n* The webinar should be of type `5`, i.e., it should be a scheduled webinar. Other types of webinars are not supported by this API.<br><br>\n**Scope:** `webinar:write`, `webinar:write:admin`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n\n\n\n\n\n\n\n',
      operationId: 'addBatchWebinarRegistrants',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    registrants: [
                      {
                        email: 'AqJiu@BkIJbPQOXXngjYCpbrlI.zyax',
                        join_url:
                          ' https://zoom.us/w/9999999?tk=oZuwHfdgAAAAAAAAAAAAAAAA&uuid=WN_XW4_SdxBBBBxLDQt',
                        registrant_id: 'conseret14re',
                      },
                      {
                        email: 'DEih6AZ@mvRTbzqfUSOItBkyPDbNbAW.ouz',
                        join_url:
                          ' https://zoom.us/w/9999999?tk=oZu52542356AAAAAA&uuid=WN_XW4_SdxBBBBxLDQt',
                        registrant_id: 'fdgsfh2ey82fuh',
                      },
                      {
                        email: 'i8OzhqFt2h@YKJmTmm.tge',
                        join_url:
                          ' https://zoom.us/w/9999999?tk=ozghdfdsghf36AAA&uuid=WN_XW4_SdxBBBBxLDQt',
                        registrant_id: 'hdsfhjf3iwh',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    registrants: Type.Optional(
                      Type.Array(
                        Type.Object({
                          email: Type.Optional(
                            Type.String({ description: 'Email address of the registrant.' }),
                          ),
                          join_url: Type.Optional(
                            Type.String({
                              description:
                                'Unique URL using which registrant can join the webinar.',
                            }),
                          ),
                          registrant_id: Type.Optional(
                            Type.String({ description: 'Unique identifier of the registrant.' }),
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
                toStandardSchemaV1(
                  Type.Object({
                    registrants: Type.Optional(
                      Type.Array(
                        Type.Object({
                          email: Type.Optional(
                            Type.String({ description: 'Email address of the registrant.' }),
                          ),
                          join_url: Type.Optional(
                            Type.String({
                              description:
                                'Unique URL using which registrant can join the webinar.',
                            }),
                          ),
                          registrant_id: Type.Optional(
                            Type.String({ description: 'Unique identifier of the registrant.' }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200` **OK** <br>\nRegistrants added.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request** <br>\n**Error Code:** `200`<br> Webinar plan is missing. You must subscribe to the webinar plan and enable webinar for this user: {0} in order to perform this action.<br><br>\n**Error Code:** `300`<br> \nThis API can only be used for scheduled webinar(webinar type: 5). Batch registration is not supported for other webinar types.<br><br>\n**Error Code:** `3038`<br>\nThis webinar is over, you can no longer register for this webinar. If you have any questions, please contact the webinar host.<br><br>\n**Error Code:** `3000`<br> Registration has not been enabled for this webinar: {0}.\n\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found** <br>\n**Error Code:** `3001`<br>\nWebinar does not exist: {0}.<br><br>\n**Error Code:** `3043`<br>\nWebinar has reached maximum attendee capacity.<br><br>\n**Error Code:** `404`<br>\nRegistration has not been enabled for this meeting: {meetingId}.\n\n\n\n',
        },
      },
      security: [{ OAuth: [] }, { Bearer: [] }],
      summary: 'Perform batch registration',
      tags: ['Webinars'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ webinarId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          auto_approve: Type.Optional(
            Type.Boolean({
              description:
                'If a meeting was scheduled with approval_type `1` (manual approval), but you would like to automatically approve the registrants that are added via this API, you can set the value of this field to `true`. \n\nYou **cannot** use this field to change approval setting for a meeting  that was originally scheduled with approval_type `0` (automatic approval).',
            }),
          ),
          registrants: Type.Optional(
            Type.Array(
              Type.Object({
                email: Type.String({
                  format: 'email',
                  description: 'Email address of the registrant.',
                }),
                first_name: Type.String({ description: 'First name of the registrant.' }),
                last_name: Type.Optional(
                  Type.String({ description: 'Last name of the registrant.' }),
                ),
              }),
            ),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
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
          registrants: Type.Optional(
            Type.Array(
              Type.Object({
                email: Type.String({
                  format: 'email',
                  description: 'Email address of the registrant.',
                }),
                first_name: Type.String({ description: 'First name of the registrant.' }),
                last_name: Type.Optional(
                  Type.String({ description: 'Last name of the registrant.' }),
                ),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webinars/:webinarId/panelists',
    describeRoute({
      description:
        'Panelists in a Webinar can view and send video, screen share, annotate, etc and do much more compared to attendees in a Webinar. \n\nUse this API to list all the panelists of a Webinar.<br><br>\n**Scopes:** `webinar:read:admin` `webinar:read`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n**Prerequisites:**<br>\n* Pro or a higher plan with [Webinar Add-on](https://zoom.us/webinar).<br> ',
      operationId: 'webinarPanelists',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    panelists: [
                      { email: 'maryjkdfdsgfshdgf@jdfdkjdglfk.jkfgdj', name: 'Mary' },
                      { email: 'dfdsgfsdhf@jkgfdgfkdhgfdjg.fkjgdf', name: 'Mike' },
                    ],
                    total_records: '2',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      panelists: Type.Optional(
                        Type.Array(
                          Type.Intersect([
                            Type.Object({
                              id: Type.Optional(Type.String({ description: "Panelist's ID." })),
                            }),
                            Type.Object(
                              {
                                email: Type.Optional(
                                  Type.String({
                                    format: 'email',
                                    description: "Panelist's email.",
                                  }),
                                ),
                                name: Type.Optional(
                                  Type.String({ description: "Panelist's full name." }),
                                ),
                              },
                              { description: 'Panelist base object.' },
                            ),
                            Type.Object({
                              join_url: Type.Optional(Type.String({ description: 'Join URL.' })),
                            }),
                          ]),
                          { description: 'List of panelist objects.' },
                        ),
                      ),
                      total_records: Type.Optional(Type.Integer({ description: 'Total records.' })),
                    },
                    { description: 'List of panelists.' },
                  ),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      panelists: Type.Optional(
                        Type.Array(
                          Type.Intersect([
                            Type.Object({
                              id: Type.Optional(Type.String({ description: "Panelist's ID." })),
                            }),
                            Type.Object(
                              {
                                email: Type.Optional(
                                  Type.String({
                                    format: 'email',
                                    description: "Panelist's email.",
                                  }),
                                ),
                                name: Type.Optional(
                                  Type.String({ description: "Panelist's full name." }),
                                ),
                              },
                              { description: 'Panelist base object.' },
                            ),
                            Type.Object({
                              join_url: Type.Optional(Type.String({ description: 'Join URL.' })),
                            }),
                          ]),
                          { description: 'List of panelist objects.' },
                        ),
                      ),
                      total_records: Type.Optional(Type.Integer({ description: 'Total records.' })),
                    },
                    { description: 'List of panelists.' },
                  ),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200`<br>\nWebinar plan subscription missing. Enable webinar for this user once the subscription is added.',
        },
        '300': { description: '**HTTP Status Code:** `300`<br>' },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\nBad request<br>\n**Error Code:** `1010`<br>\nUser does not belong to this account:{accountId}.<br>',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\nWebinar not found.<br>\n**Error Code:** `1001`<br>\nUser {userId} does not exist or does not belong to this account.<br>\n**Error Code:** `3001`<br>\nWebinar {webinarId} not found or has expired.<br>',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'List panelists',
      tags: ['Webinars'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          webinarId: Codec(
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
    '/webinars/:webinarId/panelists',
    describeRoute({
      description:
        'Panelists in a Webinar can view and send video, screen share, annotate, etc and do much more compared to attendees in a webinar.<br>Use this API to [add panelists](https://support.zoom.us/hc/en-us/articles/115005657826-Inviting-Panelists-to-a-Webinar#h_7550d59e-23f5-4703-9e22-e76bded1ed70) to a scheduled webinar.<br><br>\n**Scopes:** `webinar:write:admin` `webinar:write`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n\n\n**Prerequisites:**\n* Pro or a higher plan with [Webinar Add-on](https://zoom.us/webinar).<br> ',
      operationId: 'webinarPanelistCreate',
      responses: {
        '200': {
          description:
            '**HTTP Status Code:** `200`<br>\nWebinar plan subscription missing. Enable webinar for this user once the subscription is added.',
        },
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { id: 'doetwerggrlor', updated_at: '2019-01-25T10:04:27.051Z' },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(Type.String({ description: 'Webinar Id.' })),
                    updated_at: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'The time at which the panelist was added.',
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
                    id: Type.Optional(Type.String({ description: 'Webinar Id.' })),
                    updated_at: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'The time at which the panelist was added.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `201`<br>\nPanelist created.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\nBad request<br>\n**Error Code:** `1010`<br>\nUser does not belong to this account:{accountId}.<br>',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\nWebinar not found.<br>\n**Error Code:** `1001`<br>\nUser {userId} does not exist or does not belong to this account.<br>\n**Error Code:** `3001`<br>\nWebinar {webinarId} not found or has expired.<br>',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Add panelists',
      tags: ['Webinars'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          webinarId: Codec(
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
            panelists: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    email: Type.Optional(
                      Type.String({ format: 'email', description: "Panelist's email." }),
                    ),
                    name: Type.Optional(Type.String({ description: "Panelist's full name." })),
                  },
                  { description: 'Panelist base object.' },
                ),
                { description: 'List of panelist objects.' },
              ),
            ),
          },
          { description: 'Webinar panelist.' },
        ),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            panelists: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    email: Type.Optional(
                      Type.String({ format: 'email', description: "Panelist's email." }),
                    ),
                    name: Type.Optional(Type.String({ description: "Panelist's full name." })),
                  },
                  { description: 'Panelist base object.' },
                ),
                { description: 'List of panelist objects.' },
              ),
            ),
          },
          { description: 'Webinar panelist.' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webinars/:webinarId/panelists',
    describeRoute({
      description:
        'Remove all the panelists from a Webinar.<br>\n**Scopes:** `webinar:write:admin` `webinar:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites:**<br>\n* Pro or a higher plan with [Webinar Add-on](https://zoom.us/webinar).<br> ',
      operationId: 'webinarPanelistsDelete',
      responses: {
        '204': { description: '**HTTP Status Code:** `204`<br>\nPanelists removed.' },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\nBad request<br>\n**Error Code:** `1010`<br>\nUser does not belong to this account:{accountId}.<br>',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\nWebinar not found.<br>\n**Error Code:** `1001`<br>\nUser {userId} does not exist or does not belong to this account.<br>\n**Error Code:** `3001`<br>\nWebinar {webinarId} not found or has expired.<br>',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Remove panelists',
      tags: ['Webinars'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          webinarId: Codec(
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
  .delete(
    '/webinars/:webinarId/panelists/:panelistId',
    describeRoute({
      description:
        '[Remove](https://support.zoom.us/hc/en-us/articles/115005657826-Inviting-Panelists-to-a-Webinar#h_de31f237-a91c-4fb2-912b-ecfba8ec5ffb) a single panelist from a webinar.<br> You can retrieve the `panelistId` by calling **List Panelists API**.<br><br>\n**Scopes:** `webinar:write:admin` `webinar:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n\n**Prerequisites:**<br>\n* Pro or a higher plan with [Webinar Add-on](https://zoom.us/webinar).<br> ',
      operationId: 'webinarPanelistDelete',
      responses: {
        '200': {
          description:
            '**HTTP Status Code:** `200`<br>\nWebinar plan subscription is missing. Enable webinar for this user once the subscription is added:{userId}.',
        },
        '204': { description: '**HTTP Status Code:** `204`<br>\nPanelists removed.' },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\nBad request<br>\n**Error Code:** `1010`<br>\nUser does not belong to this account:{accountId}.<br>',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\nWebinar not found.<br>\n**Error Code:** `1001`<br>\nUser {email} does not exist or does not belong to this account.<br>\n**Error Code:** `3001`<br>\nWebinar {webinarId} not found or has expired.<br>',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Remove a panelist',
      tags: ['Webinars'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          webinarId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          panelistId: Codec(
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
    '/webinars/:webinarId/polls',
    describeRoute({
      description:
        'List all the [polls](https://support.zoom.us/hc/en-us/articles/203749865-Polling-for-Webinars) of a Webinar.<br><br>\n**Scopes:** `webinar:read:admin` `webinar:read`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n',
      operationId: 'webinarPolls',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    id: 'cdjfhdsdfd',
                    questions: [
                      { answers: ['Good', 'Not so good'], name: 'How are you?', type: 'multiple' },
                    ],
                    status: 'ended',
                    title: 'Learn something new',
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
          description: '**HTTP Status Code:** `200`<br>\nList polls of a Webinar  returned',
        },
        '404': { description: '**HTTP Status Code:** `404`<br>\nWebinar not found.<br>' },
      },
      security: [{ OAuth: [] }],
      summary: "List a webinar's polls ",
      tags: ['Webinars'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          webinarId: Codec(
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
    '/webinars/:webinarId/polls',
    describeRoute({
      description:
        'Create a [poll](https://support.zoom.us/hc/en-us/articles/203749865-Polling-for-Webinars) for a webinar.<br><br>\n**Scopes:** `webinar:write:admin` `webinar:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n',
      operationId: 'webinarPollCreate',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    id: 'cdjfhdsdfd',
                    questions: [
                      { answers: ['Good', 'Not so good'], name: 'How are you?', type: 'multiple' },
                    ],
                    status: 'ended',
                    title: 'Learn something new',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      id: Type.Optional(Type.String({ description: 'Webinar Poll ID' })),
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
                              'Status of the Webinar Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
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
                      id: Type.Optional(Type.String({ description: 'Webinar Poll ID' })),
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
                              'Status of the Webinar Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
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
          description: '**HTTP Status Code:** `201`<br>\nWebinar Poll Created',
          headers: {
            'Content-Location': {
              description: 'Location of created Webinar Poll',
              schema: { type: 'string' },
            },
          },
        },
        '300': { description: '**HTTP Status Code:** `300`<br>Invalid webinarId.' },
        '404': { description: '**HTTP Status Code:** `404`<br>\nWebinar not found.<br>' },
      },
      security: [{ OAuth: [] }],
      summary: "Create a webinar's poll",
      tags: ['Webinars'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          webinarId: Codec(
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
    '/webinars/:webinarId/polls/:pollId',
    describeRoute({
      description:
        "Get a webinar's [poll](https://support.zoom.us/hc/en-us/articles/203749865-Polling-for-Webinars) details.<br><br>\n**Scopes:** `webinar:read:admin` `webinar:read`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n",
      operationId: 'webinarPollGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    id: 'cdjfhdsdfd',
                    questions: [
                      { answers: ['Good', 'Not so good'], name: 'How are you?', type: 'multiple' },
                    ],
                    status: 'ended',
                    title: 'Learn something new',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      id: Type.Optional(Type.String({ description: 'Webinar Poll ID' })),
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
                              'Status of the Webinar Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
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
                      id: Type.Optional(Type.String({ description: 'Webinar Poll ID' })),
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
                              'Status of the Webinar Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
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
          description: '**HTTP Status Code:** `200`<br>\nWebinar Poll object returned',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\nWebinar not found.<br>\n**Error Code:** `3001`<br>\nWebinar {webinarId} not found or has expired.<br>',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get a webinar poll',
      tags: ['Webinars'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          webinarId: Codec(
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
    '/webinars/:webinarId/polls/:pollId',
    describeRoute({
      description:
        "Update a webinar's [poll](https://support.zoom.us/hc/en-us/articles/203749865-Polling-for-Webinars).<br><br>\n**Scopes:** `webinar:write:admin` `webinar:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n",
      operationId: 'webinarPollUpdate',
      responses: {
        '204': { description: '**HTTP Status Code:** `204`<br>\nWebinar Poll Updated' },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\nWebinar poll not found.<br>\n**Error Code:** `3001`<br>\nWebinar {webinarId} not found or has expired.<br>',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Update a webinar poll',
      tags: ['Webinars'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          webinarId: Codec(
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
    '/webinars/:webinarId/polls/:pollId',
    describeRoute({
      description:
        "Delete a webinar's [poll](https://support.zoom.us/hc/en-us/articles/203749865-Polling-for-Webinars).<br><br>\n**Scopes:** `webinar:write:admin` `webinar:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n",
      operationId: 'webinarPollDelete',
      responses: {
        '204': { description: '**HTTP Status Code:** `204`<br>\nWebinar Poll deleted' },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\nWebinar poll not found.<br>\n**Error Code:** `3001`<br>\nWebinar {webinarId} not found or has expired.<br>',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Delete a webinar poll',
      tags: ['Webinars'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          webinarId: Codec(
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
    '/webinars/:webinarId/registrants',
    describeRoute({
      description:
        'Zoom users with a [Webinar Plan](https://zoom.us/webinar) have access to creating and managing Webinars. Webinar allows a host to broadcast a Zoom meeting to up to 10,000 attendees. Scheduling a [Webinar with registration](https://support.zoom.us/hc/en-us/articles/204619915-Scheduling-a-Webinar-with-Registration) requires your registrants to complete a brief form before receiving the link to join the Webinar.<br>\nUse this API to list all the users that have registered for a webinar.<br><br>\n**Prerequisites:**\n* Pro or higher plan with a Webinar Add-on.<br>\n**Scopes:** `webinar:read:admin` `webinar:read`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n\n',
      operationId: 'webinarRegistrants',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    page_count: '1',
                    page_number: '1',
                    page_size: '30',
                    registrants: [
                      {
                        address: 'dsfhkdjsfh st',
                        city: 'jackson heights',
                        comments: 'Looking forward to the Webinar',
                        country: 'US',
                        create_time: '2019-02-26T23:01:16.899Z',
                        custom_questions: [
                          {
                            title: 'What do you hope to learn from this Webinar?',
                            value:
                              'Look forward to learning how you come up with new recipes and what other services you offer.',
                          },
                        ],
                        email: 'sjfkghdsg@someemail.dfgjd',
                        first_name: 'Jill',
                        id: '24000002122',
                        industry: 'Food',
                        job_title: 'Chef',
                        join_url: 'https://zoom.us/webinar/mywebinarissocooldighdghodghodg',
                        last_name: 'Chill',
                        no_of_employees: '10',
                        org: 'Cooking Org',
                        phone: '00000000',
                        purchasing_time_frame: '1-3 months',
                        role_in_purchase_process: 'Influencer',
                        state: 'NY',
                        status: 'approved',
                        zip: '11371',
                      },
                    ],
                    total_records: '1',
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
          description:
            '**HTTP Status Code:** `200`<br>\nWebinar plan subscription is missing. Enable webinar for this user once the subscription is added:{userId}.',
        },
        '300': { description: '**HTTP Status Code:** `300`<br>Invalid webinar ID.' },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\nBad request<br>\n**Error Code:** `1010`<br>\nUser does not belong to this account:{accountId}.<br>',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\nWebinar not found.<br>\n**Error Code:** `1001`<br>\nUser {userId} does not exist or does not belong to this account.<br>\n**Error Code:** `3001`<br>\nWebinar {webinarId} not found or has expired.<br>',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'List webinar registrants',
      tags: ['Webinars'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          webinarId: Codec(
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
          tracking_source_id: Type.Optional(Type.String()),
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
    '/webinars/:webinarId/registrants',
    describeRoute({
      description:
        'Zoom users with a [Webinar Plan](https://zoom.us/webinar) have access to creating and managing Webinars. Webinar allows a host to broadcast a Zoom meeting to up to 10,000 attendees. Scheduling a [Webinar with registration](https://support.zoom.us/hc/en-us/articles/204619915-Scheduling-a-Webinar-with-Registration) requires your registrants to complete a brief form before receiving the link to join the Webinar.<br>Use this API to create and submit the registration of a user for a webinar.<br><br>\n**Scopes:** `webinar:write:admin` `webinar:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites:**\n* Pro or higher plan with a Webinar Add-on.',
      operationId: 'webinarRegistrantCreate',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    id: 'velit dolore minim Ut',
                    join_url: 'pariatur',
                    registrant_id: 'culpa deserunt ea est commodo',
                    start_time: '1974-02-26T23:01:16.899Z',
                    topic: 'et laboris Lorem in Ut',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(Type.String({ description: 'Webinar ID' })),
                    join_url: Type.Optional(
                      Type.String({
                        description:
                          'Unique URL for this registrant to join the Webinar. This URL should only be shared with the registrant for whom the API request was made.',
                      }),
                    ),
                    registrant_id: Type.Optional(Type.String({ description: 'Registrant ID' })),
                    start_time: Type.Optional(
                      Type.String({ format: 'date-time', description: 'Start time' }),
                    ),
                    topic: Type.Optional(Type.String({ maxLength: 200, description: 'Topic' })),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(Type.String({ description: 'Webinar ID' })),
                    join_url: Type.Optional(
                      Type.String({
                        description:
                          'Unique URL for this registrant to join the Webinar. This URL should only be shared with the registrant for whom the API request was made.',
                      }),
                    ),
                    registrant_id: Type.Optional(Type.String({ description: 'Registrant ID' })),
                    start_time: Type.Optional(
                      Type.String({ format: 'date-time', description: 'Start time' }),
                    ),
                    topic: Type.Optional(Type.String({ maxLength: 200, description: 'Topic' })),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `201`<br>\nRegistration created.',
        },
        '300': {
          description:
            '**HTTP Status Code:** `300`<br>Invalid webinar ID. <br>\nInvalid parameter: occurrence_ids.<br>\nInvalid user name.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\nBad request<br>\n**Error Code:** `1010`<br>\nUser does not belong to this account:{accountId}.<br>\n**Error Code:** `3000`<br>\nThis webinar does not have registration as required:{webinarId}.<br>\n**Error Code:** `3027`<br>\nHost can not register.<br>\n**Error Code:** `3034`<br>\nIf you have been invited, please input your work email address.<br>\n**Error Code:** `3038`<br>\nWebinar is over, you can not register now. If you have any questions, please contact Webinar host.<br>',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\nWebinar not found.<br>\n**Error Code:** `1001`<br>\nUser {userId} does not exist or does not belong to this account.<br>\n**Error Code:** `3001`<br>\nWebinar {webinarId} not found or has expired.<br>\n',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Add a webinar registrant',
      tags: ['Webinars'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          webinarId: Codec(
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
    '/webinars/:webinarId/registrants/questions',
    describeRoute({
      description:
        'Scheduling a [Webinar with registration](https://support.zoom.us/hc/en-us/articles/204619915-Scheduling-a-Webinar-with-Registration) requires your registrants to complete a brief form with fields and questions before they can receive the link to join the Webinar.<br>Use this API to list registration questions and fields that are to be answered by users while registering for a Webinar.<br>\n**Prerequisites:**<br>  \n* Pro or higher plan with a Webinar Add-on.\n**Scopes:** `webinar:read:admin` `webinar:read`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n',
      operationId: 'webinarRegistrantsQuestionsGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    custom_questions: [
                      {
                        answers: ['array of answer choices'],
                        required: 'boolean',
                        title: 'string',
                        type: 'string',
                      },
                    ],
                    questions: [{ field_name: 'string', required: 'boolean' }],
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
                                  "An array of answer choices. Can't be used for short answer type.",
                              }),
                            ),
                            required: Type.Optional(
                              Type.Boolean({
                                description:
                                  'State whether or not the custom question is required to be answered by a registrant.',
                              }),
                            ),
                            title: Type.Optional(Type.String({ description: 'Custom question.' })),
                            type: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('short'),
                                  Type.Literal('single_radio'),
                                  Type.Literal('single_dropdown'),
                                  Type.Literal('multiple'),
                                ],
                                { description: 'The question-answer type.' },
                              ),
                            ),
                          }),
                          { description: 'Array of Registrant Custom Questions.' },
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
                                { description: 'Field name' },
                              ),
                            ),
                            required: Type.Optional(
                              Type.Boolean({
                                description:
                                  'State whether the selected fields are required or optional.',
                              }),
                            ),
                          }),
                          {
                            description:
                              'Array of registration fields whose values should be provided by registrants during registration.',
                          },
                        ),
                      ),
                    },
                    { description: 'Webinar Registrant Questions' },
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
                                  "An array of answer choices. Can't be used for short answer type.",
                              }),
                            ),
                            required: Type.Optional(
                              Type.Boolean({
                                description:
                                  'State whether or not the custom question is required to be answered by a registrant.',
                              }),
                            ),
                            title: Type.Optional(Type.String({ description: 'Custom question.' })),
                            type: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('short'),
                                  Type.Literal('single_radio'),
                                  Type.Literal('single_dropdown'),
                                  Type.Literal('multiple'),
                                ],
                                { description: 'The question-answer type.' },
                              ),
                            ),
                          }),
                          { description: 'Array of Registrant Custom Questions.' },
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
                                { description: 'Field name' },
                              ),
                            ),
                            required: Type.Optional(
                              Type.Boolean({
                                description:
                                  'State whether the selected fields are required or optional.',
                              }),
                            ),
                          }),
                          {
                            description:
                              'Array of registration fields whose values should be provided by registrants during registration.',
                          },
                        ),
                      ),
                    },
                    { description: 'Webinar Registrant Questions' },
                  ),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200`<br>\nWebinar Registrant Question object returned',
        },
        '404': { description: '**HTTP Status Code:** `404`<br>Webinar not found' },
      },
      security: [{ OAuth: [] }],
      summary: 'List registration questions',
      tags: ['Webinars'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          webinarId: Codec(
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
    '/webinars/:webinarId/registrants/questions',
    describeRoute({
      description:
        'Scheduling a [Webinar with registration](https://support.zoom.us/hc/en-us/articles/204619915-Scheduling-a-Webinar-with-Registration) requires your registrants to complete a brief form with fields and questions before they can receive the link to join the Webinar.<br>Use this API to update registration questions and fields of a scheduled Webinar that are to be answered by users while registering for a Webinar.<br><br>\n**Prerequisites:**<br>  \n* Pro or higher plan with a Webinar Add-on.\n* Registration option for Webinar should be set as required to use this API. \n**Scopes:** `webinar:write:admin` `webinar:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
      operationId: 'webinarRegistrantQuestionUpdate',
      responses: {
        '204': {
          description: '**HTTP Status Code:** `204`<br>Webinar Registrant Questions Updated',
        },
        '404': { description: '**HTTP Status Code:** `404`<br>Webinar not found' },
      },
      security: [{ OAuth: [] }],
      summary: 'Update registration questions',
      tags: ['Webinars'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          webinarId: Codec(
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
                        "An array of answer choices. Can't be used for short answer type.",
                    }),
                  ),
                  required: Type.Optional(
                    Type.Boolean({
                      description:
                        'State whether or not the custom question is required to be answered by a registrant.',
                    }),
                  ),
                  title: Type.Optional(Type.String({ description: 'Custom question.' })),
                  type: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('short'),
                        Type.Literal('single_radio'),
                        Type.Literal('single_dropdown'),
                        Type.Literal('multiple'),
                      ],
                      { description: 'The question-answer type.' },
                    ),
                  ),
                }),
                { description: 'Array of Registrant Custom Questions.' },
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
                      { description: 'Field name' },
                    ),
                  ),
                  required: Type.Optional(
                    Type.Boolean({
                      description: 'State whether the selected fields are required or optional.',
                    }),
                  ),
                }),
                {
                  description:
                    'Array of registration fields whose values should be provided by registrants during registration.',
                },
              ),
            ),
          },
          { description: 'Webinar Registrant Questions' },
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
                        "An array of answer choices. Can't be used for short answer type.",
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
                  title: Type.Optional(Type.String({ description: 'Custom question.' })),
                  type: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('short'),
                        Type.Literal('single_radio'),
                        Type.Literal('single_dropdown'),
                        Type.Literal('multiple'),
                      ],
                      { description: 'The question-answer type.' },
                    ),
                  ),
                }),
                { description: 'Array of Registrant Custom Questions.' },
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
                      { description: 'Field name' },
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
                {
                  description:
                    'Array of registration fields whose values should be provided by registrants during registration.',
                },
              ),
            ),
          },
          { description: 'Webinar Registrant Questions' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webinars/:webinarId/registrants/status',
    describeRoute({
      description:
        "Update a webinar registrant's status. Using this API, you can specify whether you want to approve a registration, deny a registration or cancel a previously approved registration.<br><br>\n**Scopes:** `webinar:write:admin` `webinar:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n\n",
      operationId: 'webinarRegistrantStatus',
      responses: {
        '200': {
          description:
            '**HTTP Status Code:** `200`<br>\nThe webinar plan subscription is missing. Enable webinar for this user once the subscription is added: {userId}.',
        },
        '300': { description: '**HTTP Status Code:** `300`<br>Invalid webinar ID.' },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\nBad request<br>\n**Error Code:** `1010`<br>\nUser does not belong to this account:{accountId}.<br>\n**Error Code:** `3035`<br>\nWebinar has reached maximum attendee capacity.<br>',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\nWebinar not found.<br>\n**Error Code:** `1001`<br>\nUser {userId} does not exist or does not belong to this account.<br>\n**Error Code:** `3001`<br>\nWebinar {webinarId} not found or has expired.<br>',
        },
      },
      security: [{ OAuth: [] }],
      summary: "Update registrant's status",
      tags: ['Webinars'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          webinarId: Codec(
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
                'Used to approve a registrant, deny a registrant, or cancel a previously approved registrant. ',
            },
          ),
          registrants: Type.Optional(
            Type.Array(
              Type.Object({
                email: Type.Optional(Type.String({ description: "Registrant's email address." })),
                id: Type.Optional(Type.String({ description: 'Registrant ID' })),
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
                'Used to approve a registrant, deny a registrant, or cancel a previously approved registrant. ',
            },
          ),
          registrants: Type.Optional(
            Type.Array(
              Type.Object({
                email: Type.Optional(Type.String({ description: "Registrant's email address." })),
                id: Type.Optional(Type.String({ description: 'Registrant ID' })),
              }),
              { description: 'List of registrants.' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webinars/:webinarId/registrants/:registrantId',
    describeRoute({
      description:
        'Zoom users with a [Webinar Plan](https://zoom.us/webinar) have access to creating and managing Webinars. Webinar allows a host to broadcast a Zoom meeting to up to 10,000 attendees. Scheduling a [Webinar with registration](https://support.zoom.us/hc/en-us/articles/204619915-Scheduling-a-Webinar-with-Registration) requires your registrants to complete a brief form before receiving the link to join the Webinar.<br>Use this API to get details on a specific user who has registered for the Webinar.<br><br>\n**Scopes:** `webinar:read:admin` `webinar:read`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites:**<br>\n* The account must have a Webinar plan.',
      operationId: 'webinarRegistrantGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    page_count: '1',
                    page_number: '1',
                    page_size: '30',
                    registrants: [
                      {
                        address: 'dsfhkdjsfh st',
                        city: 'jackson heights',
                        comments: 'Looking forward to the Webinar',
                        country: 'US',
                        create_time: '2019-02-26T23:01:16.899Z',
                        custom_questions: [
                          {
                            title: 'What do you hope to learn from this Webinar?',
                            value:
                              'Look forward to learning how you come up with new recipes and what other services you offer.',
                          },
                        ],
                        email: 'sjfkghdsg@someemail.dfgjd',
                        first_name: 'Jill',
                        id: '24000002122',
                        industry: 'Food',
                        job_title: 'Chef',
                        join_url: 'https://zoom.us/webinar/mywebinarissocooldighdghodghodg',
                        last_name: 'Chill',
                        no_of_employees: '10',
                        org: 'Cooking Org',
                        phone: '00000000',
                        purchasing_time_frame: '1-3 months',
                        role_in_purchase_process: 'Influencer',
                        state: 'NY',
                        status: 'approved',
                        zip: '11371',
                      },
                    ],
                    total_records: '1',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({ id: Type.Optional(Type.String()) }),
                    Type.Object(
                      {
                        address: Type.Optional(
                          Type.String({ description: "Registrant's address." }),
                        ),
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
                          Type.String({ maxLength: 64, description: "Registrant's last name." }),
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
                      create_time: Type.Optional(Type.String({ format: 'date-time' })),
                      join_url: Type.Optional(Type.String()),
                      status: Type.Optional(Type.String()),
                    }),
                  ]),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({ id: Type.Optional(Type.String()) }),
                    Type.Object(
                      {
                        address: Type.Optional(
                          Type.String({ description: "Registrant's address." }),
                        ),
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
                          Type.String({ maxLength: 64, description: "Registrant's last name." }),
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
                      create_time: Type.Optional(Type.String({ format: 'date-time' })),
                      join_url: Type.Optional(Type.String()),
                      status: Type.Optional(Type.String()),
                    }),
                  ]),
                ),
              ),
            },
          },
          description: 'Success.',
        },
        '300': { description: 'Invalid webinar ID.' },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\nBad request<br>\n**Error Code:** `1010`<br>\nUser does not belong to this account:{accountId}.<br>',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\nWebinar not found.<br>\n**Error Code:** `1001`<br>\nUser {userId} does not exist or does not belong to this account.<br>\n**Error Code:** `3001`<br>\nWebinar {webinarId} not found or has expired.<br>',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get a webinar registrant',
      tags: ['Webinars'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          webinarId: Codec(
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
  .delete(
    '/webinars/:webinarId/registrants/:registrantId',
    describeRoute({
      description:
        'Delete a webinar registrant.<br><br>\n**Scopes**: `webinar:write:admin` `webinar:write`<br>\n <br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'deleteWebinarRegistrant',
      responses: {
        '204': { description: '**HTTP status code:** `204` <br>\nOK' },
        '400': {
          description:
            '**HTTP status code:** `400` <br>\nBad Request<br>\n\n**Error code:** `200`<br>\nWebinar plan is missing. You must subscribe to the webinar plan and enable webinars for this user in order to perform this action: {0}.<br>\n\n**Error code:** `300`<br>\nThe value that you entered for the Registrant ID field is invalid. Enter a valid value and try again.<br>\n\n**Error code:** `404` <br>\nRegistration has not been enabled for this webinar: {0}.<br>\n\n**Error code:** `3000` <br>\nRegistrant {0} was not found.<br>\n\n**Error code:** `3001` <br>\nWebinar does not exist: {0}.',
        },
      },
      summary: 'Delete a webinar registrant',
      tags: ['Webinars'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          webinarId: Codec(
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
    '/webinars/:webinarId/status',
    describeRoute({
      description:
        "Update a webinar's status. Use this API to end an ongoing webinar.<br><br>\n**Scopes:** `webinar:write:admin` `webinar:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites:**<br>\n* The account must hold a valid [Webinar plan](https://zoom.us/webinar).",
      operationId: 'webinarStatus',
      responses: {
        '200': {
          description:
            'Webinar plan subscription is missing. Enable webinar for this user once the subscription is added:{userId}.',
        },
        '204': { description: "Webinar's status updated." },
        '400': {
          description:
            "**HTTP Status Code:** `400`<br>\nBad request<br>\n**Error Code:** `1010`<br>\nUser does not belong to this account:{accountId}.<br>\n**Error Code:** `3003`<br>\nYou are not the meeting host.<br>\n**Error Code:** `3063`<br>\nCan not end on-premise user's meeting:{meetingId}.<br>",
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\nWebinar not found.<br>\n**Error Code:** `1001`<br>\nUser {userId} does not exist or does not belong to this account.<br>\n**Error Code:** `3001`<br>\nWebinar {webinarId} not found or has expired.<br>',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Update webinar status',
      tags: ['Webinars'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          webinarId: Codec(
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
      toStandardSchemaV1(Type.Object({ action: Type.Optional(Type.Literal('end')) })),
    ),
    validator(
      'form',
      toStandardSchemaV1(Type.Object({ action: Type.Optional(Type.Literal('end')) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webinars/:webinarId/tracking_sources',
    describeRoute({
      description:
        '[Webinar Registration Tracking Sources](https://support.zoom.us/hc/en-us/articles/360000315683-Webinar-Registration-Source-Tracking) allow you to see where your registrants are coming from if you share the webinar registration page in multiple platforms. You can then use the source tracking to see the number of registrants generated from each platform.<br> Use this API to list information on all the tracking sources of a Webinar.<br>\n**Scopes:** `webinar:read:admin`, `webinar:read`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n**Prerequisites**:<br>\n* [Webinar license](https://zoom.us/webinar).\n* Registration must be required for the Webinar.\n',
      operationId: 'getTrackingSources',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    total_records: 1,
                    tracking_sources: [
                      {
                        id: '1100011100',
                        registrationr_count: 1,
                        source_name: 'general',
                        tracking_url:
                          'https://zoom.us/webinar/register/1100011100/WN_6ToMP5n6Quas2SdMjIWu7Q',
                        visitor_count: 2,
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    total_records: Type.Optional(
                      Type.Integer({
                        description: 'The total number of registration records for this Webinar.',
                      }),
                    ),
                    tracking_sources: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Optional(
                            Type.String({
                              description: 'Unique Identifier of the tracking source.',
                            }),
                          ),
                          registration_count: Type.Optional(
                            Type.Integer({
                              description: 'Number of registrations made from this source.',
                            }),
                          ),
                          source_name: Type.Optional(
                            Type.String({
                              description:
                                'Name of the source (platform) where the registration URL was shared.',
                            }),
                          ),
                          tracking_url: Type.Optional(
                            Type.String({
                              description:
                                'Tracking URL. The URL that was shared for the registration.',
                            }),
                          ),
                          visitor_count: Type.Optional(
                            Type.Integer({
                              description:
                                'Number of visitors who visited the registration page from this source.',
                            }),
                          ),
                        }),
                        { description: 'Tracking Sources object.' },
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
                    total_records: Type.Optional(
                      Type.Integer({
                        description: 'The total number of registration records for this Webinar.',
                      }),
                    ),
                    tracking_sources: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Optional(
                            Type.String({
                              description: 'Unique Identifier of the tracking source.',
                            }),
                          ),
                          registration_count: Type.Optional(
                            Type.Integer({
                              description: 'Number of registrations made from this source.',
                            }),
                          ),
                          source_name: Type.Optional(
                            Type.String({
                              description:
                                'Name of the source (platform) where the registration URL was shared.',
                            }),
                          ),
                          tracking_url: Type.Optional(
                            Type.String({
                              description:
                                'Tracking URL. The URL that was shared for the registration.',
                            }),
                          ),
                          visitor_count: Type.Optional(
                            Type.Integer({
                              description:
                                'Number of visitors who visited the registration page from this source.',
                            }),
                          ),
                        }),
                        { description: 'Tracking Sources object.' },
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get webinar tracking sources',
      tags: ['Webinars'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          webinarId: Codec(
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
