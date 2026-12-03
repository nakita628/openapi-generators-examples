import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.intersection(
                  z.object({
                    host_email: z
                      .email()
                      .meta({ description: 'Email address of the meeting host.' })
                      .exactOptional(),
                    host_id: z
                      .string()
                      .meta({ description: 'ID of the user set as host of webinar.' })
                      .exactOptional(),
                    id: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({
                        description:
                          'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
                      })
                      .exactOptional(),
                    uuid: z
                      .string()
                      .meta({
                        description:
                          "Unique Webinar ID. Each Webinar instance will generate its own Webinar UUID (i.e., after a Webinar ends, a new UUID will be generated for the next instance of the Webinar). You can retrieve a list of UUIDs from past Webinar instances using [this API](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/pastwebinars). Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.\n\n",
                      })
                      .exactOptional(),
                  }),
                  z
                    .object({
                      agenda: z.string().meta({ description: 'Webinar agenda.' }).exactOptional(),
                      created_at: z.iso
                        .datetime({ offset: true })
                        .meta({ description: 'Create time.' })
                        .exactOptional(),
                      duration: z.int().meta({ description: 'Webinar duration.' }).exactOptional(),
                      join_url: z
                        .string()
                        .meta({
                          description:
                            'URL to join the Webinar. This URL should only be shared with the users who should be invited to the Webinar.',
                        })
                        .exactOptional(),
                      occurrences: z
                        .array(
                          z
                            .object({
                              duration: z.int().meta({ description: 'Duration.' }).exactOptional(),
                              occurrence_id: z
                                .string()
                                .meta({
                                  description:
                                    'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
                                })
                                .exactOptional(),
                              start_time: z.iso
                                .datetime({ offset: true })
                                .meta({ description: 'Start time.' })
                                .exactOptional(),
                              status: z
                                .string()
                                .meta({ description: 'Occurrence status.' })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'Occurence object. This object is only returned for Recurring Webinars.',
                            }),
                        )
                        .meta({ description: 'Array of occurrence objects.' })
                        .exactOptional(),
                      password: z
                        .string()
                        .max(10)
                        .meta({
                          description:
                            'Webinar passcode. \n\nIf "Require a passcode when scheduling new meetings" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\n\n\n\n\n',
                        })
                        .exactOptional(),
                      recurrence: z
                        .object({
                          end_date_time: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description:
                                'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                            })
                            .exactOptional(),
                          end_times: z
                            .int()
                            .max(365)
                            .default(1)
                            .meta({
                              description:
                                'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
                            })
                            .exactOptional(),
                          monthly_day: z
                            .int()
                            .meta({
                              description:
                                "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                            })
                            .exactOptional(),
                          monthly_week: z
                            .union([
                              z.literal(-1),
                              z.literal(1),
                              z.literal(2),
                              z.literal(3),
                              z.literal(4),
                            ])
                            .meta({
                              description:
                                "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                            })
                            .exactOptional(),
                          monthly_week_day: z
                            .union([
                              z.literal(1),
                              z.literal(2),
                              z.literal(3),
                              z.literal(4),
                              z.literal(5),
                              z.literal(6),
                              z.literal(7),
                            ])
                            .meta({
                              description:
                                "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                            })
                            .exactOptional(),
                          repeat_interval: z
                            .int()
                            .meta({
                              description:
                                'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
                            })
                            .exactOptional(),
                          type: z
                            .union([z.literal(1), z.literal(2), z.literal(3)])
                            .meta({
                              description:
                                'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
                            }),
                          weekly_days: z
                            .string()
                            .meta({
                              description:
                                'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
                        })
                        .exactOptional(),
                      settings: z
                        .object({
                          allow_multiple_devices: z
                            .boolean()
                            .meta({ description: 'Allow attendees to join from multiple devices.' })
                            .exactOptional(),
                          alternative_hosts: z
                            .string()
                            .meta({
                              description:
                                'Alternative host emails or IDs. Multiple values separated by comma.',
                            })
                            .exactOptional(),
                          approval_type: z
                            .union([z.literal(0), z.literal(1), z.literal(2)])
                            .default(2)
                            .meta({
                              description:
                                '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                            })
                            .exactOptional(),
                          attendees_and_panelists_reminder_email_notification: z
                            .object({
                              enable: z
                                .boolean()
                                .meta({
                                  description:
                                    '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
                                })
                                .exactOptional(),
                              type: z
                                .union([
                                  z.literal(0),
                                  z.literal(1),
                                  z.literal(2),
                                  z.literal(3),
                                  z.literal(4),
                                  z.literal(5),
                                  z.literal(6),
                                  z.literal(7),
                                ])
                                .meta({
                                  description:
                                    '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description: 'Send reminder email to attendees and panelists.',
                            })
                            .exactOptional(),
                          audio: z
                            .enum(['both', 'telephony', 'voip'])
                            .default('both')
                            .meta({
                              description:
                                'Determine how participants can join the audio portion of the webinar.',
                            })
                            .exactOptional(),
                          authentication_domains: z
                            .string()
                            .meta({
                              description:
                                'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
                            })
                            .exactOptional(),
                          authentication_name: z
                            .string()
                            .meta({
                              description:
                                'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                            })
                            .exactOptional(),
                          authentication_option: z
                            .string()
                            .meta({ description: 'Webinar authentication option id.' })
                            .exactOptional(),
                          auto_recording: z
                            .enum(['local', 'cloud', 'none'])
                            .default('none')
                            .meta({
                              description:
                                'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                            })
                            .exactOptional(),
                          close_registration: z
                            .boolean()
                            .meta({ description: 'Close registration after event date.' })
                            .exactOptional(),
                          contact_email: z
                            .string()
                            .meta({ description: 'Contact email for registration' })
                            .exactOptional(),
                          contact_name: z
                            .string()
                            .meta({ description: 'Contact name for registration' })
                            .exactOptional(),
                          email_language: z
                            .string()
                            .meta({
                              description:
                                'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
                            })
                            .exactOptional(),
                          enforce_login: z
                            .boolean()
                            .meta({
                              description:
                                'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
                            })
                            .exactOptional(),
                          enforce_login_domains: z
                            .string()
                            .meta({
                              description:
                                'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
                            })
                            .exactOptional(),
                          follow_up_absentees_email_notification: z
                            .object({
                              enable: z
                                .boolean()
                                .meta({
                                  description:
                                    '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
                                })
                                .exactOptional(),
                              type: z
                                .union([
                                  z.literal(0),
                                  z.literal(1),
                                  z.literal(2),
                                  z.literal(3),
                                  z.literal(4),
                                  z.literal(5),
                                  z.literal(6),
                                  z.literal(7),
                                ])
                                .meta({
                                  description:
                                    '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'Send follow-up email to absentees.' })
                            .exactOptional(),
                          follow_up_attendees_email_notification: z
                            .object({
                              enable: z
                                .boolean()
                                .meta({
                                  description:
                                    '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
                                })
                                .exactOptional(),
                              type: z
                                .union([
                                  z.literal(0),
                                  z.literal(1),
                                  z.literal(2),
                                  z.literal(3),
                                  z.literal(4),
                                  z.literal(5),
                                  z.literal(6),
                                  z.literal(7),
                                ])
                                .meta({
                                  description:
                                    '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'Send follow-up email to attendees.' })
                            .exactOptional(),
                          global_dial_in_countries: z
                            .array(z.string())
                            .meta({ description: 'List of global dial-in countries' })
                            .exactOptional(),
                          hd_video: z
                            .boolean()
                            .default(false)
                            .meta({ description: 'Default to HD video.' })
                            .exactOptional(),
                          host_video: z
                            .boolean()
                            .meta({ description: 'Start video when host joins webinar.' })
                            .exactOptional(),
                          meeting_authentication: z
                            .boolean()
                            .meta({
                              description: '`true`- Only authenticated users can join Webinar.',
                            })
                            .exactOptional(),
                          notify_registrants: z
                            .boolean()
                            .meta({
                              description:
                                'Send notification email to registrants when the host updates a webinar.',
                            })
                            .exactOptional(),
                          on_demand: z
                            .boolean()
                            .default(false)
                            .meta({ description: 'Make the webinar on-demand' })
                            .exactOptional(),
                          panelists_invitation_email_notification: z
                            .boolean()
                            .meta({
                              description:
                                '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
                            })
                            .exactOptional(),
                          panelists_video: z
                            .boolean()
                            .meta({ description: 'Start video when panelists join webinar.' })
                            .exactOptional(),
                          post_webinar_survey: z
                            .boolean()
                            .meta({
                              description:
                                "Zoom will open a survey page in attendees' browsers after leaving the webinar",
                            })
                            .exactOptional(),
                          practice_session: z
                            .boolean()
                            .default(false)
                            .meta({ description: 'Enable practice session.' })
                            .exactOptional(),
                          question_and_answer: z
                            .object({
                              allow_anonymous_questions: z
                                .boolean()
                                .meta({
                                  description:
                                    '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
                                })
                                .exactOptional(),
                              answer_questions: z
                                .enum(['only', 'all'])
                                .meta({
                                  description:
                                    'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
                                })
                                .exactOptional(),
                              attendees_can_comment: z
                                .boolean()
                                .meta({
                                  description:
                                    '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
                                })
                                .exactOptional(),
                              attendees_can_upvote: z
                                .boolean()
                                .meta({
                                  description:
                                    '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
                                })
                                .exactOptional(),
                              enable: z
                                .boolean()
                                .meta({
                                  description:
                                    "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
                            })
                            .exactOptional(),
                          registrants_confirmation_email: z
                            .boolean()
                            .meta({ description: 'Send confirmation email to registrants' })
                            .exactOptional(),
                          registrants_email_notification: z
                            .boolean()
                            .meta({
                              description:
                                'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                            })
                            .exactOptional(),
                          registrants_restrict_number: z
                            .int()
                            .min(0)
                            .max(20000)
                            .default(0)
                            .meta({
                              description:
                                'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
                            })
                            .exactOptional(),
                          registration_type: z
                            .union([z.literal(1), z.literal(2), z.literal(3)])
                            .default(1)
                            .meta({
                              description:
                                'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
                            })
                            .exactOptional(),
                          show_share_button: z
                            .boolean()
                            .meta({
                              description: 'Show social share buttons on the registration page.',
                            })
                            .exactOptional(),
                          survey_url: z
                            .string()
                            .meta({ description: 'Survey url for post webinar survey' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Webinar settings.' })
                        .exactOptional(),
                      start_time: z.iso
                        .datetime({ offset: true })
                        .meta({ description: 'Webinar start time in GMT/UTC.' })
                        .exactOptional(),
                      start_url: z
                        .string()
                        .meta({
                          description:
                            '<br><aside>The <code>start_url</code> of a Webinar is a URL using which a host or an alternative host can start the Webinar. This URL should only be used by the host of the meeting and should not be shared with anyone other than the host of the Webinar. \n\nThe expiration time for the <code>start_url</code> field listed in the response of [Create a Webinar API](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinarcreate) is two hours for all regular users. \n\t\nFor users created using the <code>custCreate</code> option via the [Create Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usercreate) API, the expiration time of the <code>start_url</code> field is 90 days.\n\t\nFor security reasons, to retrieve the latest value for the <code>start_url</code> field programmatically (after expiry), you must call the [Retrieve a Webinar API](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinar) and refer to the value of the <code>start_url</code> field in the response.</aside><br><br><br>',
                        })
                        .exactOptional(),
                      timezone: z
                        .string()
                        .meta({ description: 'Time zone to format start_time.' })
                        .exactOptional(),
                      topic: z
                        .string()
                        .max(200)
                        .meta({ description: 'Webinar topic.' })
                        .exactOptional(),
                      tracking_fields: z
                        .array(
                          z.object({
                            field: z
                              .string()
                              .meta({ description: 'Tracking fields type' })
                              .exactOptional(),
                            value: z
                              .string()
                              .meta({ description: 'Tracking fields value' })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: 'Tracking fields' })
                        .exactOptional(),
                      type: z
                        .union([z.literal(5), z.literal(6), z.literal(9)])
                        .default(5)
                        .meta({
                          description:
                            'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Webinar object.' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.intersection(
                  z.object({
                    host_email: z
                      .email()
                      .meta({ description: 'Email address of the meeting host.' })
                      .exactOptional(),
                    host_id: z
                      .string()
                      .meta({ description: 'ID of the user set as host of webinar.' })
                      .exactOptional(),
                    id: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({
                        description:
                          'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
                      })
                      .exactOptional(),
                    uuid: z
                      .string()
                      .meta({
                        description:
                          "Unique Webinar ID. Each Webinar instance will generate its own Webinar UUID (i.e., after a Webinar ends, a new UUID will be generated for the next instance of the Webinar). You can retrieve a list of UUIDs from past Webinar instances using [this API](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/pastwebinars). Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.\n\n",
                      })
                      .exactOptional(),
                  }),
                  z
                    .object({
                      agenda: z.string().meta({ description: 'Webinar agenda.' }).exactOptional(),
                      created_at: z.iso
                        .datetime({ offset: true })
                        .meta({ description: 'Create time.' })
                        .exactOptional(),
                      duration: z.int().meta({ description: 'Webinar duration.' }).exactOptional(),
                      join_url: z
                        .string()
                        .meta({
                          description:
                            'URL to join the Webinar. This URL should only be shared with the users who should be invited to the Webinar.',
                        })
                        .exactOptional(),
                      occurrences: z
                        .array(
                          z
                            .object({
                              duration: z.int().meta({ description: 'Duration.' }).exactOptional(),
                              occurrence_id: z
                                .string()
                                .meta({
                                  description:
                                    'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
                                })
                                .exactOptional(),
                              start_time: z.iso
                                .datetime({ offset: true })
                                .meta({ description: 'Start time.' })
                                .exactOptional(),
                              status: z
                                .string()
                                .meta({ description: 'Occurrence status.' })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'Occurence object. This object is only returned for Recurring Webinars.',
                            }),
                        )
                        .meta({ description: 'Array of occurrence objects.' })
                        .exactOptional(),
                      password: z
                        .string()
                        .max(10)
                        .meta({
                          description:
                            'Webinar passcode. \n\nIf "Require a passcode when scheduling new meetings" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\n\n\n\n\n',
                        })
                        .exactOptional(),
                      recurrence: z
                        .object({
                          end_date_time: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description:
                                'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                            })
                            .exactOptional(),
                          end_times: z
                            .int()
                            .max(365)
                            .default(1)
                            .meta({
                              description:
                                'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
                            })
                            .exactOptional(),
                          monthly_day: z
                            .int()
                            .meta({
                              description:
                                "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                            })
                            .exactOptional(),
                          monthly_week: z
                            .union([
                              z.literal(-1),
                              z.literal(1),
                              z.literal(2),
                              z.literal(3),
                              z.literal(4),
                            ])
                            .meta({
                              description:
                                "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                            })
                            .exactOptional(),
                          monthly_week_day: z
                            .union([
                              z.literal(1),
                              z.literal(2),
                              z.literal(3),
                              z.literal(4),
                              z.literal(5),
                              z.literal(6),
                              z.literal(7),
                            ])
                            .meta({
                              description:
                                "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                            })
                            .exactOptional(),
                          repeat_interval: z
                            .int()
                            .meta({
                              description:
                                'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
                            })
                            .exactOptional(),
                          type: z
                            .union([z.literal(1), z.literal(2), z.literal(3)])
                            .meta({
                              description:
                                'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
                            }),
                          weekly_days: z
                            .string()
                            .meta({
                              description:
                                'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
                        })
                        .exactOptional(),
                      settings: z
                        .object({
                          allow_multiple_devices: z
                            .boolean()
                            .meta({ description: 'Allow attendees to join from multiple devices.' })
                            .exactOptional(),
                          alternative_hosts: z
                            .string()
                            .meta({
                              description:
                                'Alternative host emails or IDs. Multiple values separated by comma.',
                            })
                            .exactOptional(),
                          approval_type: z
                            .union([z.literal(0), z.literal(1), z.literal(2)])
                            .default(2)
                            .meta({
                              description:
                                '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                            })
                            .exactOptional(),
                          attendees_and_panelists_reminder_email_notification: z
                            .object({
                              enable: z
                                .boolean()
                                .meta({
                                  description:
                                    '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
                                })
                                .exactOptional(),
                              type: z
                                .union([
                                  z.literal(0),
                                  z.literal(1),
                                  z.literal(2),
                                  z.literal(3),
                                  z.literal(4),
                                  z.literal(5),
                                  z.literal(6),
                                  z.literal(7),
                                ])
                                .meta({
                                  description:
                                    '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description: 'Send reminder email to attendees and panelists.',
                            })
                            .exactOptional(),
                          audio: z
                            .enum(['both', 'telephony', 'voip'])
                            .default('both')
                            .meta({
                              description:
                                'Determine how participants can join the audio portion of the webinar.',
                            })
                            .exactOptional(),
                          authentication_domains: z
                            .string()
                            .meta({
                              description:
                                'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
                            })
                            .exactOptional(),
                          authentication_name: z
                            .string()
                            .meta({
                              description:
                                'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                            })
                            .exactOptional(),
                          authentication_option: z
                            .string()
                            .meta({ description: 'Webinar authentication option id.' })
                            .exactOptional(),
                          auto_recording: z
                            .enum(['local', 'cloud', 'none'])
                            .default('none')
                            .meta({
                              description:
                                'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                            })
                            .exactOptional(),
                          close_registration: z
                            .boolean()
                            .meta({ description: 'Close registration after event date.' })
                            .exactOptional(),
                          contact_email: z
                            .string()
                            .meta({ description: 'Contact email for registration' })
                            .exactOptional(),
                          contact_name: z
                            .string()
                            .meta({ description: 'Contact name for registration' })
                            .exactOptional(),
                          email_language: z
                            .string()
                            .meta({
                              description:
                                'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
                            })
                            .exactOptional(),
                          enforce_login: z
                            .boolean()
                            .meta({
                              description:
                                'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
                            })
                            .exactOptional(),
                          enforce_login_domains: z
                            .string()
                            .meta({
                              description:
                                'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
                            })
                            .exactOptional(),
                          follow_up_absentees_email_notification: z
                            .object({
                              enable: z
                                .boolean()
                                .meta({
                                  description:
                                    '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
                                })
                                .exactOptional(),
                              type: z
                                .union([
                                  z.literal(0),
                                  z.literal(1),
                                  z.literal(2),
                                  z.literal(3),
                                  z.literal(4),
                                  z.literal(5),
                                  z.literal(6),
                                  z.literal(7),
                                ])
                                .meta({
                                  description:
                                    '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'Send follow-up email to absentees.' })
                            .exactOptional(),
                          follow_up_attendees_email_notification: z
                            .object({
                              enable: z
                                .boolean()
                                .meta({
                                  description:
                                    '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
                                })
                                .exactOptional(),
                              type: z
                                .union([
                                  z.literal(0),
                                  z.literal(1),
                                  z.literal(2),
                                  z.literal(3),
                                  z.literal(4),
                                  z.literal(5),
                                  z.literal(6),
                                  z.literal(7),
                                ])
                                .meta({
                                  description:
                                    '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'Send follow-up email to attendees.' })
                            .exactOptional(),
                          global_dial_in_countries: z
                            .array(z.string())
                            .meta({ description: 'List of global dial-in countries' })
                            .exactOptional(),
                          hd_video: z
                            .boolean()
                            .default(false)
                            .meta({ description: 'Default to HD video.' })
                            .exactOptional(),
                          host_video: z
                            .boolean()
                            .meta({ description: 'Start video when host joins webinar.' })
                            .exactOptional(),
                          meeting_authentication: z
                            .boolean()
                            .meta({
                              description: '`true`- Only authenticated users can join Webinar.',
                            })
                            .exactOptional(),
                          notify_registrants: z
                            .boolean()
                            .meta({
                              description:
                                'Send notification email to registrants when the host updates a webinar.',
                            })
                            .exactOptional(),
                          on_demand: z
                            .boolean()
                            .default(false)
                            .meta({ description: 'Make the webinar on-demand' })
                            .exactOptional(),
                          panelists_invitation_email_notification: z
                            .boolean()
                            .meta({
                              description:
                                '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
                            })
                            .exactOptional(),
                          panelists_video: z
                            .boolean()
                            .meta({ description: 'Start video when panelists join webinar.' })
                            .exactOptional(),
                          post_webinar_survey: z
                            .boolean()
                            .meta({
                              description:
                                "Zoom will open a survey page in attendees' browsers after leaving the webinar",
                            })
                            .exactOptional(),
                          practice_session: z
                            .boolean()
                            .default(false)
                            .meta({ description: 'Enable practice session.' })
                            .exactOptional(),
                          question_and_answer: z
                            .object({
                              allow_anonymous_questions: z
                                .boolean()
                                .meta({
                                  description:
                                    '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
                                })
                                .exactOptional(),
                              answer_questions: z
                                .enum(['only', 'all'])
                                .meta({
                                  description:
                                    'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
                                })
                                .exactOptional(),
                              attendees_can_comment: z
                                .boolean()
                                .meta({
                                  description:
                                    '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
                                })
                                .exactOptional(),
                              attendees_can_upvote: z
                                .boolean()
                                .meta({
                                  description:
                                    '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
                                })
                                .exactOptional(),
                              enable: z
                                .boolean()
                                .meta({
                                  description:
                                    "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
                            })
                            .exactOptional(),
                          registrants_confirmation_email: z
                            .boolean()
                            .meta({ description: 'Send confirmation email to registrants' })
                            .exactOptional(),
                          registrants_email_notification: z
                            .boolean()
                            .meta({
                              description:
                                'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                            })
                            .exactOptional(),
                          registrants_restrict_number: z
                            .int()
                            .min(0)
                            .max(20000)
                            .default(0)
                            .meta({
                              description:
                                'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
                            })
                            .exactOptional(),
                          registration_type: z
                            .union([z.literal(1), z.literal(2), z.literal(3)])
                            .default(1)
                            .meta({
                              description:
                                'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
                            })
                            .exactOptional(),
                          show_share_button: z
                            .boolean()
                            .meta({
                              description: 'Show social share buttons on the registration page.',
                            })
                            .exactOptional(),
                          survey_url: z
                            .string()
                            .meta({ description: 'Survey url for post webinar survey' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Webinar settings.' })
                        .exactOptional(),
                      start_time: z.iso
                        .datetime({ offset: true })
                        .meta({ description: 'Webinar start time in GMT/UTC.' })
                        .exactOptional(),
                      start_url: z
                        .string()
                        .meta({
                          description:
                            '<br><aside>The <code>start_url</code> of a Webinar is a URL using which a host or an alternative host can start the Webinar. This URL should only be used by the host of the meeting and should not be shared with anyone other than the host of the Webinar. \n\nThe expiration time for the <code>start_url</code> field listed in the response of [Create a Webinar API](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinarcreate) is two hours for all regular users. \n\t\nFor users created using the <code>custCreate</code> option via the [Create Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usercreate) API, the expiration time of the <code>start_url</code> field is 90 days.\n\t\nFor security reasons, to retrieve the latest value for the <code>start_url</code> field programmatically (after expiry), you must call the [Retrieve a Webinar API](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinar) and refer to the value of the <code>start_url</code> field in the response.</aside><br><br><br>',
                        })
                        .exactOptional(),
                      timezone: z
                        .string()
                        .meta({ description: 'Time zone to format start_time.' })
                        .exactOptional(),
                      topic: z
                        .string()
                        .max(200)
                        .meta({ description: 'Webinar topic.' })
                        .exactOptional(),
                      tracking_fields: z
                        .array(
                          z.object({
                            field: z
                              .string()
                              .meta({ description: 'Tracking fields type' })
                              .exactOptional(),
                            value: z
                              .string()
                              .meta({ description: 'Tracking fields value' })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: 'Tracking fields' })
                        .exactOptional(),
                      type: z
                        .union([z.literal(5), z.literal(6), z.literal(9)])
                        .default(5)
                        .meta({
                          description:
                            'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Webinar object.' }),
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
    validator('param', z.object({ webinarId: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'query',
      z.object({
        occurrence_id: z.string().exactOptional(),
        show_previous_occurrences: z.stringbool().exactOptional(),
      }),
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
    validator('param', z.object({ webinarId: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'query',
      z.object({
        occurrence_id: z.string().exactOptional(),
        cancel_webinar_reminder: z.string().exactOptional(),
      }),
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
    validator('param', z.object({ webinarId: z.coerce.bigint().pipe(z.int64()) })),
    validator('query', z.object({ occurrence_id: z.string().exactOptional() })),
    validator(
      'json',
      z
        .object({
          agenda: z.string().meta({ description: 'Webinar description.' }).exactOptional(),
          duration: z
            .int()
            .meta({ description: 'Webinar duration (minutes). Used for scheduled webinar only.' })
            .exactOptional(),
          password: z
            .string()
            .max(10)
            .meta({
              description:
                '[Webinar passcode](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords). By default, passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ * !] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\nIf "**Require a passcode when scheduling new meetings**" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n\n\n\n\n\n\n\n',
            })
            .exactOptional(),
          recurrence: z
            .object({
              end_date_time: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                })
                .exactOptional(),
              end_times: z
                .int()
                .max(365)
                .default(1)
                .meta({
                  description:
                    'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
                })
                .exactOptional(),
              monthly_day: z
                .int()
                .default(1)
                .meta({
                  description:
                    "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                })
                .exactOptional(),
              monthly_week: z
                .union([z.literal(-1), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
                .meta({
                  description:
                    "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                })
                .exactOptional(),
              monthly_week_day: z
                .union([
                  z.literal(1),
                  z.literal(2),
                  z.literal(3),
                  z.literal(4),
                  z.literal(5),
                  z.literal(6),
                  z.literal(7),
                ])
                .meta({
                  description:
                    "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                })
                .exactOptional(),
              repeat_interval: z
                .int()
                .meta({
                  description:
                    'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
                })
                .exactOptional(),
              type: z
                .union([z.literal(1), z.literal(2), z.literal(3)])
                .meta({
                  description:
                    'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
                }),
              weekly_days: z
                .enum(['1', '2', '3', '4', '5', '6', '7'])
                .default('1')
                .meta({
                  description:
                    'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
            })
            .exactOptional(),
          settings: z
            .intersection(
              z
                .object({
                  allow_multiple_devices: z
                    .boolean()
                    .meta({ description: 'Allow attendees to join from multiple devices.' })
                    .exactOptional(),
                  alternative_hosts: z
                    .string()
                    .meta({
                      description:
                        'Alternative host emails or IDs. Multiple values separated by comma.',
                    })
                    .exactOptional(),
                  approval_type: z
                    .union([z.literal(0), z.literal(1), z.literal(2)])
                    .default(2)
                    .meta({
                      description:
                        '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                    })
                    .exactOptional(),
                  attendees_and_panelists_reminder_email_notification: z
                    .object({
                      enable: z
                        .boolean()
                        .meta({
                          description:
                            '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
                        })
                        .exactOptional(),
                      type: z
                        .union([
                          z.literal(0),
                          z.literal(1),
                          z.literal(2),
                          z.literal(3),
                          z.literal(4),
                          z.literal(5),
                          z.literal(6),
                          z.literal(7),
                        ])
                        .meta({
                          description:
                            '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Send reminder email to attendees and panelists.' })
                    .exactOptional(),
                  audio: z
                    .enum(['both', 'telephony', 'voip'])
                    .default('both')
                    .meta({
                      description:
                        'Determine how participants can join the audio portion of the webinar.',
                    })
                    .exactOptional(),
                  authentication_domains: z
                    .string()
                    .meta({
                      description:
                        'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
                    })
                    .exactOptional(),
                  authentication_name: z
                    .string()
                    .meta({
                      description:
                        'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                    })
                    .exactOptional(),
                  authentication_option: z
                    .string()
                    .meta({ description: 'Webinar authentication option id.' })
                    .exactOptional(),
                  auto_recording: z
                    .enum(['local', 'cloud', 'none'])
                    .default('none')
                    .meta({
                      description:
                        'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                    })
                    .exactOptional(),
                  close_registration: z
                    .boolean()
                    .meta({ description: 'Close registration after event date.' })
                    .exactOptional(),
                  contact_email: z
                    .string()
                    .meta({ description: 'Contact email for registration' })
                    .exactOptional(),
                  contact_name: z
                    .string()
                    .meta({ description: 'Contact name for registration' })
                    .exactOptional(),
                  email_language: z
                    .string()
                    .meta({
                      description:
                        'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
                    })
                    .exactOptional(),
                  enforce_login: z
                    .boolean()
                    .meta({
                      description:
                        'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
                    })
                    .exactOptional(),
                  enforce_login_domains: z
                    .string()
                    .meta({
                      description:
                        'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
                    })
                    .exactOptional(),
                  follow_up_absentees_email_notification: z
                    .object({
                      enable: z
                        .boolean()
                        .meta({
                          description:
                            '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
                        })
                        .exactOptional(),
                      type: z
                        .union([
                          z.literal(0),
                          z.literal(1),
                          z.literal(2),
                          z.literal(3),
                          z.literal(4),
                          z.literal(5),
                          z.literal(6),
                          z.literal(7),
                        ])
                        .meta({
                          description:
                            '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Send follow-up email to absentees.' })
                    .exactOptional(),
                  follow_up_attendees_email_notification: z
                    .object({
                      enable: z
                        .boolean()
                        .meta({
                          description:
                            '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
                        })
                        .exactOptional(),
                      type: z
                        .union([
                          z.literal(0),
                          z.literal(1),
                          z.literal(2),
                          z.literal(3),
                          z.literal(4),
                          z.literal(5),
                          z.literal(6),
                          z.literal(7),
                        ])
                        .meta({
                          description:
                            '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Send follow-up email to attendees.' })
                    .exactOptional(),
                  global_dial_in_countries: z
                    .array(z.string())
                    .meta({ description: 'List of global dial-in countries' })
                    .exactOptional(),
                  hd_video: z
                    .boolean()
                    .default(false)
                    .meta({ description: 'Default to HD video.' })
                    .exactOptional(),
                  host_video: z
                    .boolean()
                    .meta({ description: 'Start video when host joins webinar.' })
                    .exactOptional(),
                  meeting_authentication: z
                    .boolean()
                    .meta({ description: '`true`- Only authenticated users can join Webinar.' })
                    .exactOptional(),
                  notify_registrants: z
                    .boolean()
                    .meta({
                      description:
                        'Send notification email to registrants when the host updates a webinar.',
                    })
                    .exactOptional(),
                  on_demand: z
                    .boolean()
                    .default(false)
                    .meta({ description: 'Make the webinar on-demand' })
                    .exactOptional(),
                  panelists_invitation_email_notification: z
                    .boolean()
                    .meta({
                      description:
                        '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
                    })
                    .exactOptional(),
                  panelists_video: z
                    .boolean()
                    .meta({ description: 'Start video when panelists join webinar.' })
                    .exactOptional(),
                  post_webinar_survey: z
                    .boolean()
                    .meta({
                      description:
                        "Zoom will open a survey page in attendees' browsers after leaving the webinar",
                    })
                    .exactOptional(),
                  practice_session: z
                    .boolean()
                    .default(false)
                    .meta({ description: 'Enable practice session.' })
                    .exactOptional(),
                  question_and_answer: z
                    .object({
                      allow_anonymous_questions: z
                        .boolean()
                        .meta({
                          description:
                            '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
                        })
                        .exactOptional(),
                      answer_questions: z
                        .enum(['only', 'all'])
                        .meta({
                          description:
                            'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
                        })
                        .exactOptional(),
                      attendees_can_comment: z
                        .boolean()
                        .meta({
                          description:
                            '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
                        })
                        .exactOptional(),
                      attendees_can_upvote: z
                        .boolean()
                        .meta({
                          description:
                            '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
                        })
                        .exactOptional(),
                      enable: z
                        .boolean()
                        .meta({
                          description:
                            "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
                    })
                    .exactOptional(),
                  registrants_confirmation_email: z
                    .boolean()
                    .meta({ description: 'Send confirmation email to registrants' })
                    .exactOptional(),
                  registrants_email_notification: z
                    .boolean()
                    .meta({
                      description:
                        'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                    })
                    .exactOptional(),
                  registrants_restrict_number: z
                    .int()
                    .min(0)
                    .max(20000)
                    .default(0)
                    .meta({
                      description:
                        'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
                    })
                    .exactOptional(),
                  registration_type: z
                    .union([z.literal(1), z.literal(2), z.literal(3)])
                    .default(1)
                    .meta({
                      description:
                        'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
                    })
                    .exactOptional(),
                  show_share_button: z
                    .boolean()
                    .meta({ description: 'Show social share buttons on the registration page.' })
                    .exactOptional(),
                  survey_url: z
                    .string()
                    .meta({ description: 'Survey url for post webinar survey' })
                    .exactOptional(),
                })
                .meta({ description: 'Webinar settings.' }),
              z.object({
                registrants_confirmation_email: z
                  .boolean()
                  .meta({ description: 'Send confirmation email to registrants.' })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          start_time: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                "Webinar start time, in the format \"yyyy-MM-dd'T'HH:mm:ss'Z'.\" Should be in GMT time. In the format \"yyyy-MM-dd'T'HH:mm:ss.\" This should be in local time and the timezone should be specified. Only used for scheduled webinars and recurring webinars with a fixed time.",
            })
            .exactOptional(),
          timezone: z
            .string()
            .meta({
              description:
                'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
            })
            .exactOptional(),
          topic: z.string().meta({ description: 'Webinar topic.' }).exactOptional(),
          tracking_fields: z
            .array(
              z.object({
                field: z.string().meta({ description: 'Tracking fields type' }).exactOptional(),
                value: z.string().meta({ description: 'Tracking fields value' }).exactOptional(),
              }),
            )
            .meta({ description: 'Tracking fields' })
            .exactOptional(),
          type: z
            .union([z.literal(5), z.literal(6), z.literal(9)])
            .default(5)
            .meta({
              description:
                'Webinar Types:<br>`5` - webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Base webinar object for sessions.' })
        .meta({ description: 'Webinar object' }),
    ),
    validator(
      'form',
      z
        .object({
          agenda: z.string().meta({ description: 'Webinar description.' }).exactOptional(),
          duration: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({ description: 'Webinar duration (minutes). Used for scheduled webinar only.' })
            .exactOptional(),
          password: z
            .string()
            .max(10)
            .meta({
              description:
                '[Webinar passcode](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords). By default, passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ * !] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\nIf "**Require a passcode when scheduling new meetings**" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n\n\n\n\n\n\n\n',
            })
            .exactOptional(),
          recurrence: z
            .object({
              end_date_time: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                })
                .exactOptional(),
              end_times: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().max(365),
                )
                .default(1)
                .meta({
                  description:
                    'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
                })
                .exactOptional(),
              monthly_day: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .default(1)
                .meta({
                  description:
                    "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                })
                .exactOptional(),
              monthly_week: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.union([z.literal(-1), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
                )
                .meta({
                  description:
                    "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                })
                .exactOptional(),
              monthly_week_day: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.union([
                    z.literal(1),
                    z.literal(2),
                    z.literal(3),
                    z.literal(4),
                    z.literal(5),
                    z.literal(6),
                    z.literal(7),
                  ]),
                )
                .meta({
                  description:
                    "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                })
                .exactOptional(),
              repeat_interval: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({
                  description:
                    'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
                })
                .exactOptional(),
              type: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.union([z.literal(1), z.literal(2), z.literal(3)]),
                )
                .meta({
                  description:
                    'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
                }),
              weekly_days: z
                .enum(['1', '2', '3', '4', '5', '6', '7'])
                .default('1')
                .meta({
                  description:
                    'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
            })
            .exactOptional(),
          settings: z
            .intersection(
              z
                .object({
                  allow_multiple_devices: z
                    .stringbool()
                    .meta({ description: 'Allow attendees to join from multiple devices.' })
                    .exactOptional(),
                  alternative_hosts: z
                    .string()
                    .meta({
                      description:
                        'Alternative host emails or IDs. Multiple values separated by comma.',
                    })
                    .exactOptional(),
                  approval_type: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.union([z.literal(0), z.literal(1), z.literal(2)]),
                    )
                    .default(2)
                    .meta({
                      description:
                        '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                    })
                    .exactOptional(),
                  attendees_and_panelists_reminder_email_notification: z
                    .object({
                      enable: z
                        .stringbool()
                        .meta({
                          description:
                            '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
                        })
                        .exactOptional(),
                      type: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.union([
                            z.literal(0),
                            z.literal(1),
                            z.literal(2),
                            z.literal(3),
                            z.literal(4),
                            z.literal(5),
                            z.literal(6),
                            z.literal(7),
                          ]),
                        )
                        .meta({
                          description:
                            '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Send reminder email to attendees and panelists.' })
                    .exactOptional(),
                  audio: z
                    .enum(['both', 'telephony', 'voip'])
                    .default('both')
                    .meta({
                      description:
                        'Determine how participants can join the audio portion of the webinar.',
                    })
                    .exactOptional(),
                  authentication_domains: z
                    .string()
                    .meta({
                      description:
                        'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
                    })
                    .exactOptional(),
                  authentication_name: z
                    .string()
                    .meta({
                      description:
                        'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                    })
                    .exactOptional(),
                  authentication_option: z
                    .string()
                    .meta({ description: 'Webinar authentication option id.' })
                    .exactOptional(),
                  auto_recording: z
                    .enum(['local', 'cloud', 'none'])
                    .default('none')
                    .meta({
                      description:
                        'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                    })
                    .exactOptional(),
                  close_registration: z
                    .stringbool()
                    .meta({ description: 'Close registration after event date.' })
                    .exactOptional(),
                  contact_email: z
                    .string()
                    .meta({ description: 'Contact email for registration' })
                    .exactOptional(),
                  contact_name: z
                    .string()
                    .meta({ description: 'Contact name for registration' })
                    .exactOptional(),
                  email_language: z
                    .string()
                    .meta({
                      description:
                        'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
                    })
                    .exactOptional(),
                  enforce_login: z
                    .stringbool()
                    .meta({
                      description:
                        'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
                    })
                    .exactOptional(),
                  enforce_login_domains: z
                    .string()
                    .meta({
                      description:
                        'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
                    })
                    .exactOptional(),
                  follow_up_absentees_email_notification: z
                    .object({
                      enable: z
                        .stringbool()
                        .meta({
                          description:
                            '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
                        })
                        .exactOptional(),
                      type: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.union([
                            z.literal(0),
                            z.literal(1),
                            z.literal(2),
                            z.literal(3),
                            z.literal(4),
                            z.literal(5),
                            z.literal(6),
                            z.literal(7),
                          ]),
                        )
                        .meta({
                          description:
                            '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Send follow-up email to absentees.' })
                    .exactOptional(),
                  follow_up_attendees_email_notification: z
                    .object({
                      enable: z
                        .stringbool()
                        .meta({
                          description:
                            '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
                        })
                        .exactOptional(),
                      type: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.union([
                            z.literal(0),
                            z.literal(1),
                            z.literal(2),
                            z.literal(3),
                            z.literal(4),
                            z.literal(5),
                            z.literal(6),
                            z.literal(7),
                          ]),
                        )
                        .meta({
                          description:
                            '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Send follow-up email to attendees.' })
                    .exactOptional(),
                  global_dial_in_countries: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string()),
                    )
                    .meta({ description: 'List of global dial-in countries' })
                    .exactOptional(),
                  hd_video: z
                    .stringbool()
                    .default(false)
                    .meta({ description: 'Default to HD video.' })
                    .exactOptional(),
                  host_video: z
                    .stringbool()
                    .meta({ description: 'Start video when host joins webinar.' })
                    .exactOptional(),
                  meeting_authentication: z
                    .stringbool()
                    .meta({ description: '`true`- Only authenticated users can join Webinar.' })
                    .exactOptional(),
                  notify_registrants: z
                    .stringbool()
                    .meta({
                      description:
                        'Send notification email to registrants when the host updates a webinar.',
                    })
                    .exactOptional(),
                  on_demand: z
                    .stringbool()
                    .default(false)
                    .meta({ description: 'Make the webinar on-demand' })
                    .exactOptional(),
                  panelists_invitation_email_notification: z
                    .stringbool()
                    .meta({
                      description:
                        '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
                    })
                    .exactOptional(),
                  panelists_video: z
                    .stringbool()
                    .meta({ description: 'Start video when panelists join webinar.' })
                    .exactOptional(),
                  post_webinar_survey: z
                    .stringbool()
                    .meta({
                      description:
                        "Zoom will open a survey page in attendees' browsers after leaving the webinar",
                    })
                    .exactOptional(),
                  practice_session: z
                    .stringbool()
                    .default(false)
                    .meta({ description: 'Enable practice session.' })
                    .exactOptional(),
                  question_and_answer: z
                    .object({
                      allow_anonymous_questions: z
                        .stringbool()
                        .meta({
                          description:
                            '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
                        })
                        .exactOptional(),
                      answer_questions: z
                        .enum(['only', 'all'])
                        .meta({
                          description:
                            'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
                        })
                        .exactOptional(),
                      attendees_can_comment: z
                        .stringbool()
                        .meta({
                          description:
                            '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
                        })
                        .exactOptional(),
                      attendees_can_upvote: z
                        .stringbool()
                        .meta({
                          description:
                            '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
                        })
                        .exactOptional(),
                      enable: z
                        .stringbool()
                        .meta({
                          description:
                            "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
                    })
                    .exactOptional(),
                  registrants_confirmation_email: z
                    .stringbool()
                    .meta({ description: 'Send confirmation email to registrants' })
                    .exactOptional(),
                  registrants_email_notification: z
                    .stringbool()
                    .meta({
                      description:
                        'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                    })
                    .exactOptional(),
                  registrants_restrict_number: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(0).max(20000),
                    )
                    .default(0)
                    .meta({
                      description:
                        'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
                    })
                    .exactOptional(),
                  registration_type: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.union([z.literal(1), z.literal(2), z.literal(3)]),
                    )
                    .default(1)
                    .meta({
                      description:
                        'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
                    })
                    .exactOptional(),
                  show_share_button: z
                    .stringbool()
                    .meta({ description: 'Show social share buttons on the registration page.' })
                    .exactOptional(),
                  survey_url: z
                    .string()
                    .meta({ description: 'Survey url for post webinar survey' })
                    .exactOptional(),
                })
                .meta({ description: 'Webinar settings.' }),
              z.object({
                registrants_confirmation_email: z
                  .stringbool()
                  .meta({ description: 'Send confirmation email to registrants.' })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          start_time: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                "Webinar start time, in the format \"yyyy-MM-dd'T'HH:mm:ss'Z'.\" Should be in GMT time. In the format \"yyyy-MM-dd'T'HH:mm:ss.\" This should be in local time and the timezone should be specified. Only used for scheduled webinars and recurring webinars with a fixed time.",
            })
            .exactOptional(),
          timezone: z
            .string()
            .meta({
              description:
                'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
            })
            .exactOptional(),
          topic: z.string().meta({ description: 'Webinar topic.' }).exactOptional(),
          tracking_fields: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.object({
                  field: z.string().meta({ description: 'Tracking fields type' }).exactOptional(),
                  value: z.string().meta({ description: 'Tracking fields value' }).exactOptional(),
                }),
              ),
            )
            .meta({ description: 'Tracking fields' })
            .exactOptional(),
          type: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.union([z.literal(5), z.literal(6), z.literal(9)]),
            )
            .default(5)
            .meta({
              description:
                'Webinar Types:<br>`5` - webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Base webinar object for sessions.' })
        .meta({ description: 'Webinar object' }),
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
                z.object({
                  registrants: z
                    .array(
                      z.object({
                        email: z
                          .string()
                          .meta({ description: 'Email address of the registrant.' })
                          .exactOptional(),
                        join_url: z
                          .string()
                          .meta({
                            description: 'Unique URL using which registrant can join the webinar.',
                          })
                          .exactOptional(),
                        registrant_id: z
                          .string()
                          .meta({ description: 'Unique identifier of the registrant.' })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  registrants: z
                    .array(
                      z.object({
                        email: z
                          .string()
                          .meta({ description: 'Email address of the registrant.' })
                          .exactOptional(),
                        join_url: z
                          .string()
                          .meta({
                            description: 'Unique URL using which registrant can join the webinar.',
                          })
                          .exactOptional(),
                        registrant_id: z
                          .string()
                          .meta({ description: 'Unique identifier of the registrant.' })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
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
    validator('param', z.object({ webinarId: z.string() })),
    validator(
      'json',
      z.object({
        auto_approve: z
          .boolean()
          .meta({
            description:
              'If a meeting was scheduled with approval_type `1` (manual approval), but you would like to automatically approve the registrants that are added via this API, you can set the value of this field to `true`. \n\nYou **cannot** use this field to change approval setting for a meeting  that was originally scheduled with approval_type `0` (automatic approval).',
          })
          .exactOptional(),
        registrants: z
          .array(
            z.object({
              email: z.email().meta({ description: 'Email address of the registrant.' }),
              first_name: z.string().meta({ description: 'First name of the registrant.' }),
              last_name: z
                .string()
                .meta({ description: 'Last name of the registrant.' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'form',
      z.object({
        auto_approve: z
          .stringbool()
          .meta({
            description:
              'If a meeting was scheduled with approval_type `1` (manual approval), but you would like to automatically approve the registrants that are added via this API, you can set the value of this field to `true`. \n\nYou **cannot** use this field to change approval setting for a meeting  that was originally scheduled with approval_type `0` (automatic approval).',
          })
          .exactOptional(),
        registrants: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                email: z.email().meta({ description: 'Email address of the registrant.' }),
                first_name: z.string().meta({ description: 'First name of the registrant.' }),
                last_name: z
                  .string()
                  .meta({ description: 'Last name of the registrant.' })
                  .exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      }),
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
                z
                  .object({
                    panelists: z
                      .array(
                        z.intersection(
                          z.intersection(
                            z.object({
                              id: z
                                .string()
                                .meta({ description: "Panelist's ID." })
                                .exactOptional(),
                            }),
                            z
                              .object({
                                email: z
                                  .email()
                                  .meta({ description: "Panelist's email." })
                                  .exactOptional(),
                                name: z
                                  .string()
                                  .meta({ description: "Panelist's full name." })
                                  .exactOptional(),
                              })
                              .meta({ description: 'Panelist base object.' }),
                          ),
                          z.object({
                            join_url: z.string().meta({ description: 'Join URL.' }).exactOptional(),
                          }),
                        ),
                      )
                      .meta({ description: 'List of panelist objects.' })
                      .exactOptional(),
                    total_records: z.int().meta({ description: 'Total records.' }).exactOptional(),
                  })
                  .meta({ description: 'List of panelists.' })
                  .meta({ description: 'Webinar panelist.' }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z
                  .object({
                    panelists: z
                      .array(
                        z.intersection(
                          z.intersection(
                            z.object({
                              id: z
                                .string()
                                .meta({ description: "Panelist's ID." })
                                .exactOptional(),
                            }),
                            z
                              .object({
                                email: z
                                  .email()
                                  .meta({ description: "Panelist's email." })
                                  .exactOptional(),
                                name: z
                                  .string()
                                  .meta({ description: "Panelist's full name." })
                                  .exactOptional(),
                              })
                              .meta({ description: 'Panelist base object.' }),
                          ),
                          z.object({
                            join_url: z.string().meta({ description: 'Join URL.' }).exactOptional(),
                          }),
                        ),
                      )
                      .meta({ description: 'List of panelist objects.' })
                      .exactOptional(),
                    total_records: z.int().meta({ description: 'Total records.' }).exactOptional(),
                  })
                  .meta({ description: 'List of panelists.' })
                  .meta({ description: 'Webinar panelist.' }),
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
    validator('param', z.object({ webinarId: z.coerce.bigint().pipe(z.int64()) })),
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
                z.object({
                  id: z.string().meta({ description: 'Webinar Id.' }).exactOptional(),
                  updated_at: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'The time at which the panelist was added.' })
                    .exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  id: z.string().meta({ description: 'Webinar Id.' }).exactOptional(),
                  updated_at: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'The time at which the panelist was added.' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ webinarId: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'json',
      z
        .object({
          panelists: z
            .array(
              z
                .object({
                  email: z.email().meta({ description: "Panelist's email." }).exactOptional(),
                  name: z.string().meta({ description: "Panelist's full name." }).exactOptional(),
                })
                .meta({ description: 'Panelist base object.' }),
            )
            .meta({ description: 'List of panelist objects.' })
            .exactOptional(),
        })
        .meta({ description: 'Webinar panelist.' }),
    ),
    validator(
      'form',
      z
        .object({
          panelists: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .object({
                    email: z.email().meta({ description: "Panelist's email." }).exactOptional(),
                    name: z.string().meta({ description: "Panelist's full name." }).exactOptional(),
                  })
                  .meta({ description: 'Panelist base object.' }),
              ),
            )
            .meta({ description: 'List of panelist objects.' })
            .exactOptional(),
        })
        .meta({ description: 'Webinar panelist.' }),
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
    validator('param', z.object({ webinarId: z.coerce.bigint().pipe(z.int64()) })),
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
      z.object({
        webinarId: z.coerce.bigint().pipe(z.int64()),
        panelistId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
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
                z
                  .object({
                    polls: z
                      .array(
                        z.intersection(
                          z.object({
                            id: z.string().meta({ description: 'ID of Poll' }).exactOptional(),
                            status: z
                              .enum(['notstart', 'started', 'ended', 'sharing'])
                              .meta({
                                description:
                                  'Status of Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
                              })
                              .exactOptional(),
                          }),
                          z
                            .object({
                              questions: z
                                .array(
                                  z.object({
                                    answers: z
                                      .array(z.string())
                                      .meta({ description: 'Answers to the questions' })
                                      .exactOptional(),
                                    name: z
                                      .string()
                                      .meta({
                                        description: 'Question to be asked to the attendees.',
                                      })
                                      .exactOptional(),
                                    type: z
                                      .enum(['single', 'multiple'])
                                      .meta({
                                        description:
                                          'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                                      })
                                      .exactOptional(),
                                  }),
                                )
                                .meta({ description: 'Array of Polls' })
                                .exactOptional(),
                              title: z
                                .string()
                                .meta({ description: 'Title for the poll.' })
                                .exactOptional(),
                            })
                            .meta({ description: 'Poll' }),
                        ),
                      )
                      .meta({ description: 'Array of Polls' })
                      .exactOptional(),
                    total_records: z
                      .int()
                      .meta({ description: 'The number of all records available across pages' })
                      .exactOptional(),
                  })
                  .meta({ description: 'Poll List' }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z
                  .object({
                    polls: z
                      .array(
                        z.intersection(
                          z.object({
                            id: z.string().meta({ description: 'ID of Poll' }).exactOptional(),
                            status: z
                              .enum(['notstart', 'started', 'ended', 'sharing'])
                              .meta({
                                description:
                                  'Status of Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
                              })
                              .exactOptional(),
                          }),
                          z
                            .object({
                              questions: z
                                .array(
                                  z.object({
                                    answers: z
                                      .array(z.string())
                                      .meta({ description: 'Answers to the questions' })
                                      .exactOptional(),
                                    name: z
                                      .string()
                                      .meta({
                                        description: 'Question to be asked to the attendees.',
                                      })
                                      .exactOptional(),
                                    type: z
                                      .enum(['single', 'multiple'])
                                      .meta({
                                        description:
                                          'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                                      })
                                      .exactOptional(),
                                  }),
                                )
                                .meta({ description: 'Array of Polls' })
                                .exactOptional(),
                              title: z
                                .string()
                                .meta({ description: 'Title for the poll.' })
                                .exactOptional(),
                            })
                            .meta({ description: 'Poll' }),
                        ),
                      )
                      .meta({ description: 'Array of Polls' })
                      .exactOptional(),
                    total_records: z
                      .int()
                      .meta({ description: 'The number of all records available across pages' })
                      .exactOptional(),
                  })
                  .meta({ description: 'Poll List' }),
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
    validator('param', z.object({ webinarId: z.coerce.bigint().pipe(z.int64()) })),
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
                z.intersection(
                  z.object({
                    id: z.string().meta({ description: 'Webinar Poll ID' }).exactOptional(),
                    status: z
                      .enum(['notstart', 'started', 'ended', 'sharing'])
                      .meta({
                        description:
                          'Status of the Webinar Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
                      })
                      .exactOptional(),
                  }),
                  z
                    .object({
                      questions: z
                        .array(
                          z.object({
                            answers: z
                              .array(z.string())
                              .meta({ description: 'Answers to the questions' })
                              .exactOptional(),
                            name: z
                              .string()
                              .meta({ description: 'Question to be asked to the attendees.' })
                              .exactOptional(),
                            type: z
                              .enum(['single', 'multiple'])
                              .meta({
                                description:
                                  'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                              })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: 'Array of Polls' })
                        .exactOptional(),
                      title: z
                        .string()
                        .meta({ description: 'Title for the poll.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Poll' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.intersection(
                  z.object({
                    id: z.string().meta({ description: 'Webinar Poll ID' }).exactOptional(),
                    status: z
                      .enum(['notstart', 'started', 'ended', 'sharing'])
                      .meta({
                        description:
                          'Status of the Webinar Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
                      })
                      .exactOptional(),
                  }),
                  z
                    .object({
                      questions: z
                        .array(
                          z.object({
                            answers: z
                              .array(z.string())
                              .meta({ description: 'Answers to the questions' })
                              .exactOptional(),
                            name: z
                              .string()
                              .meta({ description: 'Question to be asked to the attendees.' })
                              .exactOptional(),
                            type: z
                              .enum(['single', 'multiple'])
                              .meta({
                                description:
                                  'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                              })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: 'Array of Polls' })
                        .exactOptional(),
                      title: z
                        .string()
                        .meta({ description: 'Title for the poll.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Poll' }),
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
    validator('param', z.object({ webinarId: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'json',
      z
        .object({
          questions: z
            .array(
              z.object({
                answers: z
                  .array(z.string())
                  .meta({ description: 'Answers to the questions' })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ description: 'Question to be asked to the attendees.' })
                  .exactOptional(),
                type: z
                  .enum(['single', 'multiple'])
                  .meta({
                    description:
                      'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Array of Polls' })
            .exactOptional(),
          title: z.string().meta({ description: 'Title for the poll.' }).exactOptional(),
        })
        .meta({ description: 'Poll' }),
    ),
    validator(
      'form',
      z
        .object({
          questions: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.object({
                  answers: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string()),
                    )
                    .meta({ description: 'Answers to the questions' })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ description: 'Question to be asked to the attendees.' })
                    .exactOptional(),
                  type: z
                    .enum(['single', 'multiple'])
                    .meta({
                      description:
                        'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                    })
                    .exactOptional(),
                }),
              ),
            )
            .meta({ description: 'Array of Polls' })
            .exactOptional(),
          title: z.string().meta({ description: 'Title for the poll.' }).exactOptional(),
        })
        .meta({ description: 'Poll' }),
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
                z.intersection(
                  z.object({
                    id: z.string().meta({ description: 'Webinar Poll ID' }).exactOptional(),
                    status: z
                      .enum(['notstart', 'started', 'ended', 'sharing'])
                      .meta({
                        description:
                          'Status of the Webinar Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
                      })
                      .exactOptional(),
                  }),
                  z
                    .object({
                      questions: z
                        .array(
                          z.object({
                            answers: z
                              .array(z.string())
                              .meta({ description: 'Answers to the questions' })
                              .exactOptional(),
                            name: z
                              .string()
                              .meta({ description: 'Question to be asked to the attendees.' })
                              .exactOptional(),
                            type: z
                              .enum(['single', 'multiple'])
                              .meta({
                                description:
                                  'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                              })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: 'Array of Polls' })
                        .exactOptional(),
                      title: z
                        .string()
                        .meta({ description: 'Title for the poll.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Poll' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.intersection(
                  z.object({
                    id: z.string().meta({ description: 'Webinar Poll ID' }).exactOptional(),
                    status: z
                      .enum(['notstart', 'started', 'ended', 'sharing'])
                      .meta({
                        description:
                          'Status of the Webinar Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
                      })
                      .exactOptional(),
                  }),
                  z
                    .object({
                      questions: z
                        .array(
                          z.object({
                            answers: z
                              .array(z.string())
                              .meta({ description: 'Answers to the questions' })
                              .exactOptional(),
                            name: z
                              .string()
                              .meta({ description: 'Question to be asked to the attendees.' })
                              .exactOptional(),
                            type: z
                              .enum(['single', 'multiple'])
                              .meta({
                                description:
                                  'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                              })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: 'Array of Polls' })
                        .exactOptional(),
                      title: z
                        .string()
                        .meta({ description: 'Title for the poll.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Poll' }),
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
      z.object({ webinarId: z.coerce.bigint().pipe(z.int64()), pollId: z.string() }),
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
      z.object({ webinarId: z.coerce.bigint().pipe(z.int64()), pollId: z.string() }),
    ),
    validator(
      'json',
      z
        .object({
          questions: z
            .array(
              z.object({
                answers: z
                  .array(z.string())
                  .meta({ description: 'Answers to the questions' })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ description: 'Question to be asked to the attendees.' })
                  .exactOptional(),
                type: z
                  .enum(['single', 'multiple'])
                  .meta({
                    description:
                      'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Array of Polls' })
            .exactOptional(),
          title: z.string().meta({ description: 'Title for the poll.' }).exactOptional(),
        })
        .meta({ description: 'Poll' }),
    ),
    validator(
      'form',
      z
        .object({
          questions: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.object({
                  answers: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string()),
                    )
                    .meta({ description: 'Answers to the questions' })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ description: 'Question to be asked to the attendees.' })
                    .exactOptional(),
                  type: z
                    .enum(['single', 'multiple'])
                    .meta({
                      description:
                        'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                    })
                    .exactOptional(),
                }),
              ),
            )
            .meta({ description: 'Array of Polls' })
            .exactOptional(),
          title: z.string().meta({ description: 'Title for the poll.' }).exactOptional(),
        })
        .meta({ description: 'Poll' }),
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
      z.object({ webinarId: z.coerce.bigint().pipe(z.int64()), pollId: z.string() }),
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
                z
                  .intersection(
                    z
                      .object({
                        next_page_token: z
                          .string()
                          .meta({
                            description:
                              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                          })
                          .exactOptional(),
                        page_count: z
                          .int()
                          .meta({
                            description: 'The number of pages returned for the request made.',
                          })
                          .exactOptional(),
                        page_number: z
                          .int()
                          .default(1)
                          .meta({
                            description:
                              '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
                          })
                          .exactOptional(),
                        page_size: z
                          .int()
                          .max(300)
                          .default(30)
                          .meta({
                            description: 'The number of records returned with a single API call.',
                          })
                          .exactOptional(),
                        total_records: z
                          .int()
                          .meta({
                            description:
                              'The total number of all the records available across pages.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Pagination Object.' }),
                    z.object({
                      registrants: z
                        .array(
                          z.intersection(
                            z.intersection(
                              z.object({
                                id: z
                                  .string()
                                  .meta({ description: 'Registrant ID.' })
                                  .exactOptional(),
                              }),
                              z
                                .object({
                                  address: z
                                    .string()
                                    .meta({ description: "Registrant's address." })
                                    .exactOptional(),
                                  city: z
                                    .string()
                                    .meta({ description: "Registrant's city." })
                                    .exactOptional(),
                                  comments: z
                                    .string()
                                    .meta({
                                      description:
                                        'A field that allows registrants to provide any questions or comments that they might have.',
                                    })
                                    .exactOptional(),
                                  country: z
                                    .string()
                                    .meta({
                                      description:
                                        "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                                    })
                                    .exactOptional(),
                                  custom_questions: z
                                    .array(
                                      z
                                        .object({
                                          title: z.string().exactOptional(),
                                          value: z.string().exactOptional(),
                                        })
                                        .meta({ description: 'Custom Question.' }),
                                    )
                                    .meta({ description: 'Custom questions.' })
                                    .exactOptional(),
                                  email: z
                                    .string()
                                    .max(128)
                                    .meta({
                                      description: 'A valid email address of the registrant.',
                                    }),
                                  first_name: z
                                    .string()
                                    .max(64)
                                    .meta({ description: "Registrant's first name." }),
                                  industry: z
                                    .string()
                                    .meta({ description: "Registrant's Industry." })
                                    .exactOptional(),
                                  job_title: z
                                    .string()
                                    .meta({ description: "Registrant's job title." })
                                    .exactOptional(),
                                  last_name: z
                                    .string()
                                    .max(64)
                                    .meta({ description: "Registrant's last name." })
                                    .exactOptional(),
                                  no_of_employees: z
                                    .string()
                                    .meta({
                                      description:
                                        'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                                    })
                                    .exactOptional(),
                                  org: z
                                    .string()
                                    .meta({ description: "Registrant's Organization." })
                                    .exactOptional(),
                                  phone: z
                                    .string()
                                    .meta({ description: "Registrant's Phone number." })
                                    .exactOptional(),
                                  purchasing_time_frame: z
                                    .string()
                                    .meta({
                                      description:
                                        'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                                    })
                                    .exactOptional(),
                                  role_in_purchase_process: z
                                    .string()
                                    .meta({
                                      description:
                                        'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                                    })
                                    .exactOptional(),
                                  state: z
                                    .string()
                                    .meta({ description: "Registrant's State/Province." })
                                    .exactOptional(),
                                  zip: z
                                    .string()
                                    .meta({ description: "Registrant's Zip/Postal Code." })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Registrant base object.' })
                                .meta({ description: ' Registrant.' }),
                            ),
                            z.object({
                              create_time: z.iso
                                .datetime({ offset: true })
                                .meta({
                                  description: 'The time at which the registrant registered.',
                                })
                                .exactOptional(),
                              join_url: z
                                .string()
                                .meta({
                                  description:
                                    'The URL using which an approved registrant can join the webinar.',
                                })
                                .exactOptional(),
                              status: z
                                .string()
                                .meta({
                                  description:
                                    "The status of the registrant's registration. <br> `approved`: User has been successfully approved for the webinar.<br> `pending`:  The registration is still pending.<br> `denied`: User has been denied from joining the webinar.",
                                })
                                .exactOptional(),
                            }),
                          ),
                        )
                        .meta({ description: 'List of registrant objects.' })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'List of users.' })
                  .meta({ description: 'List of users.' }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z
                  .intersection(
                    z
                      .object({
                        next_page_token: z
                          .string()
                          .meta({
                            description:
                              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                          })
                          .exactOptional(),
                        page_count: z
                          .int()
                          .meta({
                            description: 'The number of pages returned for the request made.',
                          })
                          .exactOptional(),
                        page_number: z
                          .int()
                          .default(1)
                          .meta({
                            description:
                              '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
                          })
                          .exactOptional(),
                        page_size: z
                          .int()
                          .max(300)
                          .default(30)
                          .meta({
                            description: 'The number of records returned with a single API call.',
                          })
                          .exactOptional(),
                        total_records: z
                          .int()
                          .meta({
                            description:
                              'The total number of all the records available across pages.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Pagination Object.' }),
                    z.object({
                      registrants: z
                        .array(
                          z.intersection(
                            z.intersection(
                              z.object({
                                id: z
                                  .string()
                                  .meta({ description: 'Registrant ID.' })
                                  .exactOptional(),
                              }),
                              z
                                .object({
                                  address: z
                                    .string()
                                    .meta({ description: "Registrant's address." })
                                    .exactOptional(),
                                  city: z
                                    .string()
                                    .meta({ description: "Registrant's city." })
                                    .exactOptional(),
                                  comments: z
                                    .string()
                                    .meta({
                                      description:
                                        'A field that allows registrants to provide any questions or comments that they might have.',
                                    })
                                    .exactOptional(),
                                  country: z
                                    .string()
                                    .meta({
                                      description:
                                        "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                                    })
                                    .exactOptional(),
                                  custom_questions: z
                                    .array(
                                      z
                                        .object({
                                          title: z.string().exactOptional(),
                                          value: z.string().exactOptional(),
                                        })
                                        .meta({ description: 'Custom Question.' }),
                                    )
                                    .meta({ description: 'Custom questions.' })
                                    .exactOptional(),
                                  email: z
                                    .string()
                                    .max(128)
                                    .meta({
                                      description: 'A valid email address of the registrant.',
                                    }),
                                  first_name: z
                                    .string()
                                    .max(64)
                                    .meta({ description: "Registrant's first name." }),
                                  industry: z
                                    .string()
                                    .meta({ description: "Registrant's Industry." })
                                    .exactOptional(),
                                  job_title: z
                                    .string()
                                    .meta({ description: "Registrant's job title." })
                                    .exactOptional(),
                                  last_name: z
                                    .string()
                                    .max(64)
                                    .meta({ description: "Registrant's last name." })
                                    .exactOptional(),
                                  no_of_employees: z
                                    .string()
                                    .meta({
                                      description:
                                        'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                                    })
                                    .exactOptional(),
                                  org: z
                                    .string()
                                    .meta({ description: "Registrant's Organization." })
                                    .exactOptional(),
                                  phone: z
                                    .string()
                                    .meta({ description: "Registrant's Phone number." })
                                    .exactOptional(),
                                  purchasing_time_frame: z
                                    .string()
                                    .meta({
                                      description:
                                        'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                                    })
                                    .exactOptional(),
                                  role_in_purchase_process: z
                                    .string()
                                    .meta({
                                      description:
                                        'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                                    })
                                    .exactOptional(),
                                  state: z
                                    .string()
                                    .meta({ description: "Registrant's State/Province." })
                                    .exactOptional(),
                                  zip: z
                                    .string()
                                    .meta({ description: "Registrant's Zip/Postal Code." })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Registrant base object.' })
                                .meta({ description: ' Registrant.' }),
                            ),
                            z.object({
                              create_time: z.iso
                                .datetime({ offset: true })
                                .meta({
                                  description: 'The time at which the registrant registered.',
                                })
                                .exactOptional(),
                              join_url: z
                                .string()
                                .meta({
                                  description:
                                    'The URL using which an approved registrant can join the webinar.',
                                })
                                .exactOptional(),
                              status: z
                                .string()
                                .meta({
                                  description:
                                    "The status of the registrant's registration. <br> `approved`: User has been successfully approved for the webinar.<br> `pending`:  The registration is still pending.<br> `denied`: User has been denied from joining the webinar.",
                                })
                                .exactOptional(),
                            }),
                          ),
                        )
                        .meta({ description: 'List of registrant objects.' })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'List of users.' })
                  .meta({ description: 'List of users.' }),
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
    validator('param', z.object({ webinarId: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'query',
      z.object({
        occurrence_id: z.string().exactOptional(),
        status: z.enum(['pending', 'approved', 'denied']).default('approved').exactOptional(),
        tracking_source_id: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(30)
          .exactOptional(),
        page_number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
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
                z.object({
                  id: z.string().meta({ description: 'Webinar ID' }).exactOptional(),
                  join_url: z
                    .string()
                    .meta({
                      description:
                        'Unique URL for this registrant to join the Webinar. This URL should only be shared with the registrant for whom the API request was made.',
                    })
                    .exactOptional(),
                  registrant_id: z.string().meta({ description: 'Registrant ID' }).exactOptional(),
                  start_time: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Start time' })
                    .exactOptional(),
                  topic: z.string().max(200).meta({ description: 'Topic' }).exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  id: z.string().meta({ description: 'Webinar ID' }).exactOptional(),
                  join_url: z
                    .string()
                    .meta({
                      description:
                        'Unique URL for this registrant to join the Webinar. This URL should only be shared with the registrant for whom the API request was made.',
                    })
                    .exactOptional(),
                  registrant_id: z.string().meta({ description: 'Registrant ID' }).exactOptional(),
                  start_time: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Start time' })
                    .exactOptional(),
                  topic: z.string().max(200).meta({ description: 'Topic' }).exactOptional(),
                }),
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
    validator('param', z.object({ webinarId: z.coerce.bigint().pipe(z.int64()) })),
    validator('query', z.object({ occurrence_ids: z.string().exactOptional() })),
    validator(
      'json',
      z
        .object({
          address: z.string().meta({ description: "Registrant's address." }).exactOptional(),
          city: z.string().meta({ description: "Registrant's city." }).exactOptional(),
          comments: z
            .string()
            .meta({
              description:
                'A field that allows registrants to provide any questions or comments that they might have.',
            })
            .exactOptional(),
          country: z
            .string()
            .meta({
              description:
                "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
            })
            .exactOptional(),
          custom_questions: z
            .array(
              z
                .object({ title: z.string().exactOptional(), value: z.string().exactOptional() })
                .meta({ description: 'Custom Question.' }),
            )
            .meta({ description: 'Custom questions.' })
            .exactOptional(),
          email: z
            .string()
            .max(128)
            .meta({ description: 'A valid email address of the registrant.' }),
          first_name: z.string().max(64).meta({ description: "Registrant's first name." }),
          industry: z.string().meta({ description: "Registrant's Industry." }).exactOptional(),
          job_title: z.string().meta({ description: "Registrant's job title." }).exactOptional(),
          last_name: z
            .string()
            .max(64)
            .meta({ description: "Registrant's last name." })
            .exactOptional(),
          no_of_employees: z
            .string()
            .meta({
              description:
                'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
            })
            .exactOptional(),
          org: z.string().meta({ description: "Registrant's Organization." }).exactOptional(),
          phone: z.string().meta({ description: "Registrant's Phone number." }).exactOptional(),
          purchasing_time_frame: z
            .string()
            .meta({
              description:
                'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
            })
            .exactOptional(),
          role_in_purchase_process: z
            .string()
            .meta({
              description:
                'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
            })
            .exactOptional(),
          state: z.string().meta({ description: "Registrant's State/Province." }).exactOptional(),
          zip: z.string().meta({ description: "Registrant's Zip/Postal Code." }).exactOptional(),
        })
        .meta({ description: 'Registrant base object.' })
        .meta({ description: 'Webinar registrant.' }),
    ),
    validator(
      'form',
      z
        .object({
          address: z.string().meta({ description: "Registrant's address." }).exactOptional(),
          city: z.string().meta({ description: "Registrant's city." }).exactOptional(),
          comments: z
            .string()
            .meta({
              description:
                'A field that allows registrants to provide any questions or comments that they might have.',
            })
            .exactOptional(),
          country: z
            .string()
            .meta({
              description:
                "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
            })
            .exactOptional(),
          custom_questions: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .object({ title: z.string().exactOptional(), value: z.string().exactOptional() })
                  .meta({ description: 'Custom Question.' }),
              ),
            )
            .meta({ description: 'Custom questions.' })
            .exactOptional(),
          email: z
            .string()
            .max(128)
            .meta({ description: 'A valid email address of the registrant.' }),
          first_name: z.string().max(64).meta({ description: "Registrant's first name." }),
          industry: z.string().meta({ description: "Registrant's Industry." }).exactOptional(),
          job_title: z.string().meta({ description: "Registrant's job title." }).exactOptional(),
          last_name: z
            .string()
            .max(64)
            .meta({ description: "Registrant's last name." })
            .exactOptional(),
          no_of_employees: z
            .string()
            .meta({
              description:
                'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
            })
            .exactOptional(),
          org: z.string().meta({ description: "Registrant's Organization." }).exactOptional(),
          phone: z.string().meta({ description: "Registrant's Phone number." }).exactOptional(),
          purchasing_time_frame: z
            .string()
            .meta({
              description:
                'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
            })
            .exactOptional(),
          role_in_purchase_process: z
            .string()
            .meta({
              description:
                'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
            })
            .exactOptional(),
          state: z.string().meta({ description: "Registrant's State/Province." }).exactOptional(),
          zip: z.string().meta({ description: "Registrant's Zip/Postal Code." }).exactOptional(),
        })
        .meta({ description: 'Registrant base object.' })
        .meta({ description: 'Webinar registrant.' }),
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
                z
                  .object({
                    custom_questions: z
                      .array(
                        z.object({
                          answers: z
                            .array(z.string())
                            .meta({
                              description:
                                "An array of answer choices. Can't be used for short answer type.",
                            })
                            .exactOptional(),
                          required: z
                            .boolean()
                            .meta({
                              description:
                                'State whether or not the custom question is required to be answered by a registrant.',
                            })
                            .exactOptional(),
                          title: z
                            .string()
                            .meta({ description: 'Custom question.' })
                            .exactOptional(),
                          type: z
                            .enum(['short', 'single_radio', 'single_dropdown', 'multiple'])
                            .meta({ description: 'The question-answer type.' })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: 'Array of Registrant Custom Questions.' })
                      .exactOptional(),
                    questions: z
                      .array(
                        z.object({
                          field_name: z
                            .enum([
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
                            ])
                            .meta({ description: 'Field name' })
                            .exactOptional(),
                          required: z
                            .boolean()
                            .meta({
                              description:
                                'State whether the selected fields are required or optional.',
                            })
                            .exactOptional(),
                        }),
                      )
                      .meta({
                        description:
                          'Array of registration fields whose values should be provided by registrants during registration.',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Webinar Registrant Questions' }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z
                  .object({
                    custom_questions: z
                      .array(
                        z.object({
                          answers: z
                            .array(z.string())
                            .meta({
                              description:
                                "An array of answer choices. Can't be used for short answer type.",
                            })
                            .exactOptional(),
                          required: z
                            .boolean()
                            .meta({
                              description:
                                'State whether or not the custom question is required to be answered by a registrant.',
                            })
                            .exactOptional(),
                          title: z
                            .string()
                            .meta({ description: 'Custom question.' })
                            .exactOptional(),
                          type: z
                            .enum(['short', 'single_radio', 'single_dropdown', 'multiple'])
                            .meta({ description: 'The question-answer type.' })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: 'Array of Registrant Custom Questions.' })
                      .exactOptional(),
                    questions: z
                      .array(
                        z.object({
                          field_name: z
                            .enum([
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
                            ])
                            .meta({ description: 'Field name' })
                            .exactOptional(),
                          required: z
                            .boolean()
                            .meta({
                              description:
                                'State whether the selected fields are required or optional.',
                            })
                            .exactOptional(),
                        }),
                      )
                      .meta({
                        description:
                          'Array of registration fields whose values should be provided by registrants during registration.',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Webinar Registrant Questions' }),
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
    validator('param', z.object({ webinarId: z.coerce.bigint().pipe(z.int64()) })),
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
    validator('param', z.object({ webinarId: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'json',
      z
        .object({
          custom_questions: z
            .array(
              z.object({
                answers: z
                  .array(z.string())
                  .meta({
                    description: "An array of answer choices. Can't be used for short answer type.",
                  })
                  .exactOptional(),
                required: z
                  .boolean()
                  .meta({
                    description:
                      'State whether or not the custom question is required to be answered by a registrant.',
                  })
                  .exactOptional(),
                title: z.string().meta({ description: 'Custom question.' }).exactOptional(),
                type: z
                  .enum(['short', 'single_radio', 'single_dropdown', 'multiple'])
                  .meta({ description: 'The question-answer type.' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Array of Registrant Custom Questions.' })
            .exactOptional(),
          questions: z
            .array(
              z.object({
                field_name: z
                  .enum([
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
                  ])
                  .meta({ description: 'Field name' })
                  .exactOptional(),
                required: z
                  .boolean()
                  .meta({
                    description: 'State whether the selected fields are required or optional.',
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'Array of registration fields whose values should be provided by registrants during registration.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Webinar Registrant Questions' }),
    ),
    validator(
      'form',
      z
        .object({
          custom_questions: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.object({
                  answers: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string()),
                    )
                    .meta({
                      description:
                        "An array of answer choices. Can't be used for short answer type.",
                    })
                    .exactOptional(),
                  required: z
                    .stringbool()
                    .meta({
                      description:
                        'State whether or not the custom question is required to be answered by a registrant.',
                    })
                    .exactOptional(),
                  title: z.string().meta({ description: 'Custom question.' }).exactOptional(),
                  type: z
                    .enum(['short', 'single_radio', 'single_dropdown', 'multiple'])
                    .meta({ description: 'The question-answer type.' })
                    .exactOptional(),
                }),
              ),
            )
            .meta({ description: 'Array of Registrant Custom Questions.' })
            .exactOptional(),
          questions: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.object({
                  field_name: z
                    .enum([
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
                    ])
                    .meta({ description: 'Field name' })
                    .exactOptional(),
                  required: z
                    .stringbool()
                    .meta({
                      description: 'State whether the selected fields are required or optional.',
                    })
                    .exactOptional(),
                }),
              ),
            )
            .meta({
              description:
                'Array of registration fields whose values should be provided by registrants during registration.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Webinar Registrant Questions' }),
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
    validator('param', z.object({ webinarId: z.coerce.bigint().pipe(z.int64()) })),
    validator('query', z.object({ occurrence_id: z.string().exactOptional() })),
    validator(
      'json',
      z.object({
        action: z
          .enum(['approve', 'cancel', 'deny'])
          .meta({
            description:
              'Used to approve a registrant, deny a registrant, or cancel a previously approved registrant. ',
          }),
        registrants: z
          .array(
            z.object({
              email: z
                .string()
                .meta({ description: "Registrant's email address." })
                .exactOptional(),
              id: z.string().meta({ description: 'Registrant ID' }).exactOptional(),
            }),
          )
          .meta({ description: 'List of registrants.' })
          .exactOptional(),
      }),
    ),
    validator(
      'form',
      z.object({
        action: z
          .enum(['approve', 'cancel', 'deny'])
          .meta({
            description:
              'Used to approve a registrant, deny a registrant, or cancel a previously approved registrant. ',
          }),
        registrants: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                email: z
                  .string()
                  .meta({ description: "Registrant's email address." })
                  .exactOptional(),
                id: z.string().meta({ description: 'Registrant ID' }).exactOptional(),
              }),
            ),
          )
          .meta({ description: 'List of registrants.' })
          .exactOptional(),
      }),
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
                z.intersection(
                  z.intersection(
                    z.object({ id: z.string().exactOptional() }),
                    z
                      .object({
                        address: z
                          .string()
                          .meta({ description: "Registrant's address." })
                          .exactOptional(),
                        city: z
                          .string()
                          .meta({ description: "Registrant's city." })
                          .exactOptional(),
                        comments: z
                          .string()
                          .meta({
                            description:
                              'A field that allows registrants to provide any questions or comments that they might have.',
                          })
                          .exactOptional(),
                        country: z
                          .string()
                          .meta({
                            description:
                              "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                          })
                          .exactOptional(),
                        custom_questions: z
                          .array(
                            z
                              .object({
                                title: z.string().exactOptional(),
                                value: z.string().exactOptional(),
                              })
                              .meta({ description: 'Custom Question.' }),
                          )
                          .meta({ description: 'Custom questions.' })
                          .exactOptional(),
                        email: z
                          .string()
                          .max(128)
                          .meta({ description: 'A valid email address of the registrant.' }),
                        first_name: z
                          .string()
                          .max(64)
                          .meta({ description: "Registrant's first name." }),
                        industry: z
                          .string()
                          .meta({ description: "Registrant's Industry." })
                          .exactOptional(),
                        job_title: z
                          .string()
                          .meta({ description: "Registrant's job title." })
                          .exactOptional(),
                        last_name: z
                          .string()
                          .max(64)
                          .meta({ description: "Registrant's last name." })
                          .exactOptional(),
                        no_of_employees: z
                          .string()
                          .meta({
                            description:
                              'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                          })
                          .exactOptional(),
                        org: z
                          .string()
                          .meta({ description: "Registrant's Organization." })
                          .exactOptional(),
                        phone: z
                          .string()
                          .meta({ description: "Registrant's Phone number." })
                          .exactOptional(),
                        purchasing_time_frame: z
                          .string()
                          .meta({
                            description:
                              'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                          })
                          .exactOptional(),
                        role_in_purchase_process: z
                          .string()
                          .meta({
                            description:
                              'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                          })
                          .exactOptional(),
                        state: z
                          .string()
                          .meta({ description: "Registrant's State/Province." })
                          .exactOptional(),
                        zip: z
                          .string()
                          .meta({ description: "Registrant's Zip/Postal Code." })
                          .exactOptional(),
                      })
                      .meta({ description: 'Registrant base object.' })
                      .meta({ description: 'Webinar registrant.' }),
                  ),
                  z.object({
                    create_time: z.iso.datetime({ offset: true }).exactOptional(),
                    join_url: z.string().exactOptional(),
                    status: z.string().exactOptional(),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    z.object({ id: z.string().exactOptional() }),
                    z
                      .object({
                        address: z
                          .string()
                          .meta({ description: "Registrant's address." })
                          .exactOptional(),
                        city: z
                          .string()
                          .meta({ description: "Registrant's city." })
                          .exactOptional(),
                        comments: z
                          .string()
                          .meta({
                            description:
                              'A field that allows registrants to provide any questions or comments that they might have.',
                          })
                          .exactOptional(),
                        country: z
                          .string()
                          .meta({
                            description:
                              "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                          })
                          .exactOptional(),
                        custom_questions: z
                          .array(
                            z
                              .object({
                                title: z.string().exactOptional(),
                                value: z.string().exactOptional(),
                              })
                              .meta({ description: 'Custom Question.' }),
                          )
                          .meta({ description: 'Custom questions.' })
                          .exactOptional(),
                        email: z
                          .string()
                          .max(128)
                          .meta({ description: 'A valid email address of the registrant.' }),
                        first_name: z
                          .string()
                          .max(64)
                          .meta({ description: "Registrant's first name." }),
                        industry: z
                          .string()
                          .meta({ description: "Registrant's Industry." })
                          .exactOptional(),
                        job_title: z
                          .string()
                          .meta({ description: "Registrant's job title." })
                          .exactOptional(),
                        last_name: z
                          .string()
                          .max(64)
                          .meta({ description: "Registrant's last name." })
                          .exactOptional(),
                        no_of_employees: z
                          .string()
                          .meta({
                            description:
                              'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                          })
                          .exactOptional(),
                        org: z
                          .string()
                          .meta({ description: "Registrant's Organization." })
                          .exactOptional(),
                        phone: z
                          .string()
                          .meta({ description: "Registrant's Phone number." })
                          .exactOptional(),
                        purchasing_time_frame: z
                          .string()
                          .meta({
                            description:
                              'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                          })
                          .exactOptional(),
                        role_in_purchase_process: z
                          .string()
                          .meta({
                            description:
                              'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                          })
                          .exactOptional(),
                        state: z
                          .string()
                          .meta({ description: "Registrant's State/Province." })
                          .exactOptional(),
                        zip: z
                          .string()
                          .meta({ description: "Registrant's Zip/Postal Code." })
                          .exactOptional(),
                      })
                      .meta({ description: 'Registrant base object.' })
                      .meta({ description: 'Webinar registrant.' }),
                  ),
                  z.object({
                    create_time: z.iso.datetime({ offset: true }).exactOptional(),
                    join_url: z.string().exactOptional(),
                    status: z.string().exactOptional(),
                  }),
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
      z.object({ webinarId: z.coerce.bigint().pipe(z.int64()), registrantId: z.string() }),
    ),
    validator('query', z.object({ occurrence_id: z.string().exactOptional() })),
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
      z.object({
        webinarId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        registrantId: z.string(),
      }),
    ),
    validator('query', z.object({ occurrence_id: z.string().exactOptional() })),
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
    validator('param', z.object({ webinarId: z.coerce.bigint().pipe(z.int64()) })),
    validator('json', z.object({ action: z.literal('end').exactOptional() })),
    validator('form', z.object({ action: z.literal('end').exactOptional() })),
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
                z.object({
                  total_records: z
                    .int()
                    .meta({
                      description: 'The total number of registration records for this Webinar.',
                    })
                    .exactOptional(),
                  tracking_sources: z
                    .array(
                      z.object({
                        id: z
                          .string()
                          .meta({ description: 'Unique Identifier of the tracking source.' })
                          .exactOptional(),
                        registration_count: z
                          .int()
                          .meta({ description: 'Number of registrations made from this source.' })
                          .exactOptional(),
                        source_name: z
                          .string()
                          .meta({
                            description:
                              'Name of the source (platform) where the registration URL was shared.',
                          })
                          .exactOptional(),
                        tracking_url: z
                          .string()
                          .meta({
                            description:
                              'Tracking URL. The URL that was shared for the registration.',
                          })
                          .exactOptional(),
                        visitor_count: z
                          .int()
                          .meta({
                            description:
                              'Number of visitors who visited the registration page from this source.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Tracking Sources object.' })
                    .exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  total_records: z
                    .int()
                    .meta({
                      description: 'The total number of registration records for this Webinar.',
                    })
                    .exactOptional(),
                  tracking_sources: z
                    .array(
                      z.object({
                        id: z
                          .string()
                          .meta({ description: 'Unique Identifier of the tracking source.' })
                          .exactOptional(),
                        registration_count: z
                          .int()
                          .meta({ description: 'Number of registrations made from this source.' })
                          .exactOptional(),
                        source_name: z
                          .string()
                          .meta({
                            description:
                              'Name of the source (platform) where the registration URL was shared.',
                          })
                          .exactOptional(),
                        tracking_url: z
                          .string()
                          .meta({
                            description:
                              'Tracking URL. The URL that was shared for the registration.',
                          })
                          .exactOptional(),
                        visitor_count: z
                          .int()
                          .meta({
                            description:
                              'Number of visitors who visited the registration page from this source.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Tracking Sources object.' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ webinarId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
