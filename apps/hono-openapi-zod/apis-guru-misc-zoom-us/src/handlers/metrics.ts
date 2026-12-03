import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const metricsHandler = new Hono()
  .get(
    '/metrics/client/feedback',
    describeRoute({
      description:
        'Retrieve survey results from [Zoom meetings client feedback](https://support.zoom.us/hc/en-us/articles/115005855266-End-of-Meeting-Feedback-Survey#h_e30d552b-6d8e-4e0a-a588-9ca8180c4dbf). <br> You can specify a monthly date range for the dashboard data using the `from` and `to` query parameters. The month should fall within the last six months.\n\n**Prerequisites:**\n* Business or higher account\n* [Feedback to Zoom](https://support.zoom.us/hc/en-us/articles/115005838023) enabled.\n\n**Scope:** `account:read:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`',
      operationId: 'dashboardClientFeedback',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    client_feedbacks: [
                      {
                        feedback_id: '53532100000',
                        feedback_name: 'Poor audio quality.',
                        participants_count: 1,
                      },
                      {
                        feedback_id: '53532100000',
                        feedback_name: 'They could not hear us.',
                        participants_count: 2,
                      },
                    ],
                    from: '2013-03-16',
                    to: '2013-04-16',
                    total_records: 2,
                  },
                },
              },
              schema: resolver(
                z.object({
                  client_feedbacks: z
                    .array(
                      z.object({
                        feedback_id: z
                          .string()
                          .meta({ description: 'Feedback Id' })
                          .exactOptional(),
                        feedback_name: z
                          .string()
                          .meta({ description: 'Feedback Name' })
                          .exactOptional(),
                        participants_count: z
                          .int()
                          .meta({
                            description: 'The number of participants that upvoted the feedback.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  from: z.iso
                    .date()
                    .meta({ description: 'Start date for this report' })
                    .exactOptional(),
                  to: z.iso
                    .date()
                    .meta({ description: 'End date for this report' })
                    .exactOptional(),
                  total_records: z
                    .int()
                    .meta({ description: 'The number of all records available across pages' })
                    .exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  client_feedbacks: z
                    .array(
                      z.object({
                        feedback_id: z
                          .string()
                          .meta({ description: 'Feedback Id' })
                          .exactOptional(),
                        feedback_name: z
                          .string()
                          .meta({ description: 'Feedback Name' })
                          .exactOptional(),
                        participants_count: z
                          .int()
                          .meta({
                            description: 'The number of participants that upvoted the feedback.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  from: z.iso
                    .date()
                    .meta({ description: 'Start date for this report' })
                    .exactOptional(),
                  to: z.iso
                    .date()
                    .meta({ description: 'End date for this report' })
                    .exactOptional(),
                  total_records: z
                    .int()
                    .meta({ description: 'The number of all records available across pages' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nClient Feedback details returned.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'List Zoom meetings client feedback',
      tags: ['Dashboards'],
    }),
    validator('query', z.object({ from: z.iso.date(), to: z.iso.date() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/client/feedback/:feedbackId',
    describeRoute({
      description:
        'Retrieve detailed information on a [Zoom meetings client feedback](https://support.zoom.us/hc/en-us/articles/115005855266-End-of-Meeting-Feedback-Survey#h_e30d552b-6d8e-4e0a-a588-9ca8180c4dbf). <br> You can specify a monthly date range for the dashboard data using the `from` and `to` query parameters. The month should fall within the last six months.\n\n**Prerequisites:**\n* Business or higher account\n* [Feedback to Zoom](https://support.zoom.us/hc/en-us/articles/115005838023) enabled.\n\n**Scope:** `dashboard_home:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`\n\n`',
      operationId: 'dashboardClientFeedbackDetail',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    client_feedback_details: [
                      {
                        email: 'hdfgjsfhdfbs@someemail.sdfkhjdf',
                        meeting_id: '3789500000000',
                        participant_name: 'Meghan Styles',
                        time: '2017-10-21T11:35:33.480Z',
                      },
                    ],
                    from: '2017-09-28',
                    next_page_token: 'w7587w4eiyfsudgf',
                    page_size: 30,
                    to: '2017-10-28',
                  },
                },
              },
              schema: resolver(
                z.intersection(
                  z.intersection(
                    z.object({
                      from: z.iso
                        .date()
                        .meta({ description: 'Start date for this report' })
                        .exactOptional(),
                      to: z.iso
                        .date()
                        .meta({ description: 'End date for this report' })
                        .exactOptional(),
                    }),
                    z
                      .object({
                        next_page_token: z
                          .string()
                          .meta({
                            description:
                              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of the available result list exceeds the page size. The expiration period is 15 minutes.',
                          })
                          .exactOptional(),
                        page_size: z
                          .int()
                          .max(300)
                          .default(30)
                          .meta({
                            description: 'The amount of records returns within a single API call. ',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Pagination object.' }),
                  ),
                  z.object({
                    client_feedback_details: z
                      .array(
                        z.object({
                          email: z
                            .string()
                            .meta({ description: 'Email address of the participant.' })
                            .exactOptional(),
                          meeting_id: z
                            .string()
                            .meta({ description: 'Meeting ID' })
                            .exactOptional(),
                          participant_name: z
                            .string()
                            .meta({ description: 'Participant Name' })
                            .exactOptional(),
                          time: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description:
                                'Time at which the feedback was submitted by the participant.',
                            })
                            .exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    z.object({
                      from: z.iso
                        .date()
                        .meta({ description: 'Start date for this report' })
                        .exactOptional(),
                      to: z.iso
                        .date()
                        .meta({ description: 'End date for this report' })
                        .exactOptional(),
                    }),
                    z
                      .object({
                        next_page_token: z
                          .string()
                          .meta({
                            description:
                              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of the available result list exceeds the page size. The expiration period is 15 minutes.',
                          })
                          .exactOptional(),
                        page_size: z
                          .int()
                          .max(300)
                          .default(30)
                          .meta({
                            description: 'The amount of records returns within a single API call. ',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Pagination object.' }),
                  ),
                  z.object({
                    client_feedback_details: z
                      .array(
                        z.object({
                          email: z
                            .string()
                            .meta({ description: 'Email address of the participant.' })
                            .exactOptional(),
                          meeting_id: z
                            .string()
                            .meta({ description: 'Meeting ID' })
                            .exactOptional(),
                          participant_name: z
                            .string()
                            .meta({ description: 'Participant Name' })
                            .exactOptional(),
                          time: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description:
                                'Time at which the feedback was submitted by the participant.',
                            })
                            .exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nClient Feedback details returned',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get zoom meetings client feedback',
      tags: ['Dashboards'],
    }),
    validator('param', z.object({ feedbackId: z.string() })),
    validator(
      'query',
      z.object({
        from: z.iso.date().exactOptional(),
        to: z.iso.date().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(30)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/client/satisfaction',
    describeRoute({
      description:
        "If the [End of Meeting Feedback Survey](https://support.zoom.us/hc/en-us/articles/115005855266) option is enabled, attendees will be prompted with a survey window where they can tap either the **Thumbs Up** or **Thumbs Down** button that indicates their Zoom meeting experience. With this API, you can get information on the attendees' meeting satisfaction. Specify a monthly date range for the query using the from and to query parameters. The month should fall within the last six months.\n\nTo get information on the survey results with negative experiences (indicated by **Thumbs Down**), use the [Get Zoom Meetings Client Feedback API](https://marketplace.zoom.us/docs/api-reference/zoom-api/dashboards/dashboardclientfeedbackdetail).<br>\n**Scopes:** `dashboard:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`",
      operationId: 'listMeetingSatisfaction',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    client_satisfaction: [
                      {
                        date: '2019-08-05',
                        good_count: 5,
                        none_count: 0,
                        not_good_count: 1,
                        satisfaction_percent: 100,
                      },
                      {
                        date: '2019-08-06',
                        good_count: 0,
                        none_count: 0,
                        not_good_count: 0,
                        satisfaction_percent: 100,
                      },
                    ],
                    from: '2019-08-05',
                    to: '2019-09-05',
                    total_records: 30,
                  },
                },
              },
              schema: resolver(
                z.object({
                  client_satisfaction: z
                    .array(
                      z.object({
                        date: z.iso
                          .date()
                          .meta({ description: 'Date of the report.' })
                          .exactOptional(),
                        good_count: z
                          .int()
                          .meta({
                            description:
                              'The total number of "thumbs up" received for this meeting.',
                          })
                          .exactOptional(),
                        none_count: z
                          .int()
                          .meta({
                            description:
                              "The total number of attendees who didn't submit any response (neither thumbs up nor thumbs down).",
                          })
                          .exactOptional(),
                        not_good_count: z
                          .int()
                          .meta({
                            description:
                              'The total number of "thumbs down" received for this meeting.',
                          })
                          .exactOptional(),
                        satisfaction_percent: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description:
                              'Satisfaction Percentage.\nThe satisfaction percentage is calculated as `(good_count + none_count)` / `total_count`.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  from: z.iso
                    .date()
                    .meta({ description: "Start date for this report in 'yyyy-mm-dd' format." })
                    .exactOptional(),
                  to: z.iso
                    .date()
                    .meta({ description: "End date for this report in 'yyyy-mm-dd' format." })
                    .exactOptional(),
                  total_records: z
                    .int()
                    .meta({
                      description: 'The total number of records available across all pages.',
                    })
                    .exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  client_satisfaction: z
                    .array(
                      z.object({
                        date: z.iso
                          .date()
                          .meta({ description: 'Date of the report.' })
                          .exactOptional(),
                        good_count: z
                          .int()
                          .meta({
                            description:
                              'The total number of "thumbs up" received for this meeting.',
                          })
                          .exactOptional(),
                        none_count: z
                          .int()
                          .meta({
                            description:
                              "The total number of attendees who didn't submit any response (neither thumbs up nor thumbs down).",
                          })
                          .exactOptional(),
                        not_good_count: z
                          .int()
                          .meta({
                            description:
                              'The total number of "thumbs down" received for this meeting.',
                          })
                          .exactOptional(),
                        satisfaction_percent: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description:
                              'Satisfaction Percentage.\nThe satisfaction percentage is calculated as `(good_count + none_count)` / `total_count`.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  from: z.iso
                    .date()
                    .meta({ description: "Start date for this report in 'yyyy-mm-dd' format." })
                    .exactOptional(),
                  to: z.iso
                    .date()
                    .meta({ description: "End date for this report in 'yyyy-mm-dd' format." })
                    .exactOptional(),
                  total_records: z
                    .int()
                    .meta({
                      description: 'The total number of records available across all pages.',
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nClient satisfaction data returned. ',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'List client meeting satisfaction',
      tags: ['Dashboards'],
    }),
    validator(
      'query',
      z.object({ from: z.iso.date().exactOptional(), to: z.iso.date().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/crc',
    describeRoute({
      description:
        'A Cloud Room Connector allows H.323/SIP endpoints to connect to a Zoom meeting. \n\nUse this API to get the hour by hour CRC Port usage for a specified period of time. <aside class=\'notice\'>We will provide the report for a maximum of one month. For example, if "from" is set to "2017-08-05" and "to" is set to "2017-10-10", we will adjust "from" to "2017-09-10".</aside><br><br>\n**Prerequisites:**<br>\n* Business, Education or API Plan.\n* Room Connector must be enabled on the account.<br><br>\n**Scopes:** `dashboard_crc:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy` ',
      operationId: 'dashboardCRC',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    crc_ports_usage: [
                      {
                        crc_ports_hour_usage: [{ hour: 'sed', max_usage: 8, total_usage: 14 }],
                        date_time: '2019-05-01T15:13:39.424Z',
                      },
                    ],
                    from: '2019-04-03',
                    to: '2019-04-04',
                  },
                },
              },
              schema: resolver(
                z.intersection(
                  z.object({
                    from: z.iso
                      .date()
                      .meta({ description: 'Start date for this report.' })
                      .exactOptional(),
                    to: z.iso
                      .date()
                      .meta({ description: 'End date for this report.' })
                      .exactOptional(),
                  }),
                  z.object({
                    crc_ports_usage: z
                      .array(
                        z.object({
                          crc_ports_hour_usage: z
                            .array(
                              z.object({
                                hour: z
                                  .string()
                                  .meta({
                                    description:
                                      'Hour in the day, during which the CRC was used. For example if the CRC was used at 11 pm, the value of this field will be 23.',
                                  })
                                  .exactOptional(),
                                max_usage: z
                                  .int()
                                  .meta({
                                    description:
                                      'The maximum number of concurrent ports that are being used in that hour.',
                                  })
                                  .exactOptional(),
                                total_usage: z
                                  .int()
                                  .meta({
                                    description:
                                      'The total number of H.323/SIP connections in that hour.',
                                  })
                                  .exactOptional(),
                              }),
                            )
                            .exactOptional(),
                          date_time: z.iso
                            .datetime({ offset: true })
                            .meta({ description: 'The date and time of the port usage.' })
                            .exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.intersection(
                  z.object({
                    from: z.iso
                      .date()
                      .meta({ description: 'Start date for this report.' })
                      .exactOptional(),
                    to: z.iso
                      .date()
                      .meta({ description: 'End date for this report.' })
                      .exactOptional(),
                  }),
                  z.object({
                    crc_ports_usage: z
                      .array(
                        z.object({
                          crc_ports_hour_usage: z
                            .array(
                              z.object({
                                hour: z
                                  .string()
                                  .meta({
                                    description:
                                      'Hour in the day, during which the CRC was used. For example if the CRC was used at 11 pm, the value of this field will be 23.',
                                  })
                                  .exactOptional(),
                                max_usage: z
                                  .int()
                                  .meta({
                                    description:
                                      'The maximum number of concurrent ports that are being used in that hour.',
                                  })
                                  .exactOptional(),
                                total_usage: z
                                  .int()
                                  .meta({
                                    description:
                                      'The total number of H.323/SIP connections in that hour.',
                                  })
                                  .exactOptional(),
                              }),
                            )
                            .exactOptional(),
                          date_time: z.iso
                            .datetime({ offset: true })
                            .meta({ description: 'The date and time of the port usage.' })
                            .exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  }),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200`<br>\nCRC usage returned.<br>\nOnly available for paid accounts that have enabled the Dashboard feature.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get CRC port usage',
      tags: ['Dashboards'],
    }),
    validator('query', z.object({ from: z.iso.date(), to: z.iso.date() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/im',
    describeRoute({
      description:
        'Get [metrics](https://support.zoom.us/hc/en-us/articles/204654719-Dashboard#h_cc7e9749-1c70-4afb-a9a2-9680654821e4) on how users are utilizing the Zoom Chat Client.<br><br> <br> You can specify a monthly date range for the dashboard data using the `from` and `to` query parameters. The month should fall within the last six months.\n**Scope:** `dashboard_im:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Resource-intensive`<br>\n**Prerequisites:**<br>\n* Business or a higher plan.\n\n',
      operationId: 'dashboardIM',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    from: '2019-04-09',
                    page_count: 1,
                    page_size: 1,
                    to: '2019-05-09',
                    total_records: 1,
                    users: [
                      {
                        calls_receive: 5,
                        calls_send: 1,
                        email: 'ipsum@ipsumemailksfj.sfhkf',
                        emoji_receive: 5,
                        emoji_send: 4,
                        files_receive: 8,
                        files_send: 3,
                        group_receive: 5,
                        group_send: 5,
                        images_receive: 2,
                        images_send: 5,
                        total_receive: 30,
                        total_send: 20,
                        user_id: 'sdfjk393lklrf',
                        user_name: 'culpa ipsum',
                        videos_receive: 2,
                        videos_send: 1,
                        voice_receive: 3,
                        voice_send: 0,
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                z.intersection(
                  z.intersection(
                    z.object({
                      from: z.iso
                        .date()
                        .meta({ description: 'Start date for this report.' })
                        .exactOptional(),
                      to: z.iso
                        .date()
                        .meta({ description: 'End date for this report.' })
                        .exactOptional(),
                    }),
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
                        page_size: z
                          .int()
                          .max(300)
                          .default(30)
                          .meta({
                            description: 'The number of records returned within a single API call.',
                          })
                          .exactOptional(),
                        total_records: z
                          .int()
                          .meta({
                            description: 'The number of all records available across pages.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Pagination object.' }),
                  ),
                  z.object({
                    users: z
                      .array(
                        z.object({
                          calls_receive: z
                            .int()
                            .meta({
                              description:
                                'Total number of instant meeting calls received by the user.',
                            })
                            .exactOptional(),
                          calls_send: z
                            .int()
                            .meta({
                              description:
                                'Total number of instant meeting calls made by the user.',
                            })
                            .exactOptional(),
                          email: z.email().meta({ description: 'User email.' }).exactOptional(),
                          emoji_receive: z
                            .int()
                            .meta({ description: 'Total number of emojis received by the user.' })
                            .exactOptional(),
                          emoji_send: z
                            .int()
                            .meta({ description: 'Total number of emojis sent by the user.' })
                            .exactOptional(),
                          files_receive: z
                            .int()
                            .meta({ description: 'Total number of files received by the user.' })
                            .exactOptional(),
                          files_send: z
                            .int()
                            .meta({ description: 'Total number of files sent by the user.' })
                            .exactOptional(),
                          group_receive: z
                            .int()
                            .meta({
                              description:
                                'Total number of messages received by the user in channels.',
                            })
                            .exactOptional(),
                          group_send: z
                            .int()
                            .meta({
                              description: 'Total number of messages sent by the user in channels.',
                            })
                            .exactOptional(),
                          images_receive: z
                            .int()
                            .meta({ description: 'Total number of images received by the user.' })
                            .exactOptional(),
                          images_send: z
                            .int()
                            .meta({ description: 'Total number of images sent by the user.' })
                            .exactOptional(),
                          total_receive: z
                            .int()
                            .meta({ description: 'Total number of messages received by the user.' })
                            .exactOptional(),
                          total_send: z
                            .int()
                            .meta({ description: 'Total number of messages sent by the user.' })
                            .exactOptional(),
                          user_id: z.string().meta({ description: 'User ID.' }).exactOptional(),
                          user_name: z
                            .string()
                            .meta({ description: 'User display name.' })
                            .exactOptional(),
                          videos_receive: z
                            .int()
                            .meta({
                              description: 'Total number of video files received by the user. ',
                            })
                            .exactOptional(),
                          videos_send: z
                            .int()
                            .meta({ description: 'Total number of video files sent by the user.' })
                            .exactOptional(),
                          voice_receive: z
                            .int()
                            .meta({
                              description: 'Total number of voice files received by the user.',
                            })
                            .exactOptional(),
                          voice_send: z
                            .int()
                            .meta({ description: 'Total number of voice files sent by the user.' })
                            .exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    z.object({
                      from: z.iso
                        .date()
                        .meta({ description: 'Start date for this report.' })
                        .exactOptional(),
                      to: z.iso
                        .date()
                        .meta({ description: 'End date for this report.' })
                        .exactOptional(),
                    }),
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
                        page_size: z
                          .int()
                          .max(300)
                          .default(30)
                          .meta({
                            description: 'The number of records returned within a single API call.',
                          })
                          .exactOptional(),
                        total_records: z
                          .int()
                          .meta({
                            description: 'The number of all records available across pages.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Pagination object.' }),
                  ),
                  z.object({
                    users: z
                      .array(
                        z.object({
                          calls_receive: z
                            .int()
                            .meta({
                              description:
                                'Total number of instant meeting calls received by the user.',
                            })
                            .exactOptional(),
                          calls_send: z
                            .int()
                            .meta({
                              description:
                                'Total number of instant meeting calls made by the user.',
                            })
                            .exactOptional(),
                          email: z.email().meta({ description: 'User email.' }).exactOptional(),
                          emoji_receive: z
                            .int()
                            .meta({ description: 'Total number of emojis received by the user.' })
                            .exactOptional(),
                          emoji_send: z
                            .int()
                            .meta({ description: 'Total number of emojis sent by the user.' })
                            .exactOptional(),
                          files_receive: z
                            .int()
                            .meta({ description: 'Total number of files received by the user.' })
                            .exactOptional(),
                          files_send: z
                            .int()
                            .meta({ description: 'Total number of files sent by the user.' })
                            .exactOptional(),
                          group_receive: z
                            .int()
                            .meta({
                              description:
                                'Total number of messages received by the user in channels.',
                            })
                            .exactOptional(),
                          group_send: z
                            .int()
                            .meta({
                              description: 'Total number of messages sent by the user in channels.',
                            })
                            .exactOptional(),
                          images_receive: z
                            .int()
                            .meta({ description: 'Total number of images received by the user.' })
                            .exactOptional(),
                          images_send: z
                            .int()
                            .meta({ description: 'Total number of images sent by the user.' })
                            .exactOptional(),
                          total_receive: z
                            .int()
                            .meta({ description: 'Total number of messages received by the user.' })
                            .exactOptional(),
                          total_send: z
                            .int()
                            .meta({ description: 'Total number of messages sent by the user.' })
                            .exactOptional(),
                          user_id: z.string().meta({ description: 'User ID.' }).exactOptional(),
                          user_name: z
                            .string()
                            .meta({ description: 'User display name.' })
                            .exactOptional(),
                          videos_receive: z
                            .int()
                            .meta({
                              description: 'Total number of video files received by the user. ',
                            })
                            .exactOptional(),
                          videos_send: z
                            .int()
                            .meta({ description: 'Total number of video files sent by the user.' })
                            .exactOptional(),
                          voice_receive: z
                            .int()
                            .meta({
                              description: 'Total number of voice files received by the user.',
                            })
                            .exactOptional(),
                          voice_send: z
                            .int()
                            .meta({ description: 'Total number of voice files sent by the user.' })
                            .exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  }),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200`<br>\nIM details returned.<br>\nOnly available for paid accounts that have enabled the dashboard feature.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get IM metrics',
      tags: ['Dashboards'],
    }),
    validator(
      'query',
      z.object({
        from: z.iso.date(),
        to: z.iso.date(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(30)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/issues/zoomrooms',
    describeRoute({
      description:
        'Get information on top 25 Zoom Rooms with issues in a month. The month specified with the "from" and "to" range should fall within the last six months.<br>\n**Scope:** `dashboard_home:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:**<br>\n* Business or a higher plan.\n* Zoom Room must be enabled in the account.',
      operationId: 'dashboardIssueZoomRoom',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.object({
                    from: z.iso
                      .date()
                      .meta({ description: 'Start date for this report' })
                      .exactOptional(),
                    to: z.iso
                      .date()
                      .meta({ description: 'End date for this report' })
                      .exactOptional(),
                    total_records: z
                      .int()
                      .meta({ description: 'The number of all records available across pages' })
                      .exactOptional(),
                  }),
                  z.object({
                    zoom_rooms: z
                      .array(
                        z.object({
                          id: z.string().meta({ description: 'Zoom Room ID' }).exactOptional(),
                          issues_count: z
                            .int()
                            .meta({ description: 'Issue Count of Zoom Room' })
                            .exactOptional(),
                          room_name: z
                            .string()
                            .meta({ description: 'Zoom Room Name' })
                            .exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.intersection(
                  z.object({
                    from: z.iso
                      .date()
                      .meta({ description: 'Start date for this report' })
                      .exactOptional(),
                    to: z.iso
                      .date()
                      .meta({ description: 'End date for this report' })
                      .exactOptional(),
                    total_records: z
                      .int()
                      .meta({ description: 'The number of all records available across pages' })
                      .exactOptional(),
                  }),
                  z.object({
                    zoom_rooms: z
                      .array(
                        z.object({
                          id: z.string().meta({ description: 'Zoom Room ID' }).exactOptional(),
                          issues_count: z
                            .int()
                            .meta({ description: 'Issue Count of Zoom Room' })
                            .exactOptional(),
                          room_name: z
                            .string()
                            .meta({ description: 'Zoom Room Name' })
                            .exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nZoom Room with issue details returned',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get top 25 Zoom Rooms with issues',
      tags: ['Dashboards'],
    }),
    validator('query', z.object({ from: z.iso.date(), to: z.iso.date() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/issues/zoomrooms/:zoomroomId',
    describeRoute({
      description:
        'Get information about the issues that occured on the Top 25 **Zoom Rooms with issues** in an acount. <br> You can specify a monthly date range for the dashboard data using the `from` and `to` query parameters. The month should fall within the last six months.\n\n**Scope:** `dashboard_home:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:** <br>\n* Business or a higher plan.\n* Zoom Room must be enabled in the account.',
      operationId: 'dashboardIssueDetailZoomRoom',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    from: '2019-02-28',
                    issue_details: [
                      { issue: 'Zoom room is offline', time: '2019-03-07T11:17:00.956Z' },
                    ],
                    page_count: 1,
                    page_size: 1,
                    to: '2019-03-28',
                    total_records: 1,
                  },
                },
              },
              schema: resolver(
                z.intersection(
                  z.intersection(
                    z.object({
                      from: z.iso
                        .date()
                        .meta({ description: 'Start date for this report' })
                        .exactOptional(),
                      to: z.iso
                        .date()
                        .meta({ description: 'End date for this report' })
                        .exactOptional(),
                    }),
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
                        page_size: z
                          .int()
                          .max(300)
                          .default(30)
                          .meta({
                            description: 'The number of records returned within a single API call.',
                          })
                          .exactOptional(),
                        total_records: z
                          .int()
                          .meta({
                            description: 'The number of all records available across pages.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Pagination object.' }),
                  ),
                  z.object({
                    issue_details: z
                      .array(
                        z.object({
                          issue: z
                            .string()
                            .meta({
                              description:
                                'Zoom Room Issue Detail.<br> The value of the this field could be one of the following:<br>\n* `Room Controller disconnected`<br>\n* `Room Controller connected`\n* `Selected camera has disconnected`\n* `Selected camera is reconnected`\n* `Selected microphone has disconnected`\n* `Selected microphone is reconnected`\n* `Selected speaker has disconnected`\n* `Selected speaker is reconnected`\n* `Zoom room is offline`\n* `Zoom room is online`\n* `High CPU usage is detected`\n* `Low bandwidth network is detected`\n* `{name} battery is low`\n* `{name} battery is normal`\n* `{name} disconnected`\n* `{name} connected`\n* `{name} is not charging`\n\nPossible values for {name}: <br>\n* Zoom Rooms Computer \n* Controller\n* Scheduling Display',
                            })
                            .exactOptional(),
                          time: z.iso
                            .datetime({ offset: true })
                            .meta({ description: 'Time at which the issue was encountered.' })
                            .exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    z.object({
                      from: z.iso
                        .date()
                        .meta({ description: 'Start date for this report' })
                        .exactOptional(),
                      to: z.iso
                        .date()
                        .meta({ description: 'End date for this report' })
                        .exactOptional(),
                    }),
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
                        page_size: z
                          .int()
                          .max(300)
                          .default(30)
                          .meta({
                            description: 'The number of records returned within a single API call.',
                          })
                          .exactOptional(),
                        total_records: z
                          .int()
                          .meta({
                            description: 'The number of all records available across pages.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Pagination object.' }),
                  ),
                  z.object({
                    issue_details: z
                      .array(
                        z.object({
                          issue: z
                            .string()
                            .meta({
                              description:
                                'Zoom Room Issue Detail.<br> The value of the this field could be one of the following:<br>\n* `Room Controller disconnected`<br>\n* `Room Controller connected`\n* `Selected camera has disconnected`\n* `Selected camera is reconnected`\n* `Selected microphone has disconnected`\n* `Selected microphone is reconnected`\n* `Selected speaker has disconnected`\n* `Selected speaker is reconnected`\n* `Zoom room is offline`\n* `Zoom room is online`\n* `High CPU usage is detected`\n* `Low bandwidth network is detected`\n* `{name} battery is low`\n* `{name} battery is normal`\n* `{name} disconnected`\n* `{name} connected`\n* `{name} is not charging`\n\nPossible values for {name}: <br>\n* Zoom Rooms Computer \n* Controller\n* Scheduling Display',
                            })
                            .exactOptional(),
                          time: z.iso
                            .datetime({ offset: true })
                            .meta({ description: 'Time at which the issue was encountered.' })
                            .exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nZoom Room with issue details returned',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get issues of Zoom Rooms',
      tags: ['Dashboards'],
    }),
    validator('param', z.object({ zoomroomId: z.string() })),
    validator(
      'query',
      z.object({
        from: z.iso.date(),
        to: z.iso.date(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(30)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/meetings',
    describeRoute({
      description:
        'List total live or past meetings that occurred during a specified period of time. This overview will show if features such as audio, video, screen sharing, and recording were being used in the meeting. You can also see the license types of each user on your account.<br> You can specify a monthly date range for the dashboard data using the `from` and `to` query parameters. The month should fall within the last six months.<br>\n**Scopes:** `dashboard_meetings:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Resource-intensive`<br><br>\n**Prerequisites:** <br>\n* Business or a higher plan.<br><br>',
      operationId: 'dashboardMeetings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    from: 'string [date]',
                    meetings: [
                      {
                        duration: 'string',
                        email: 'string',
                        end_time: 'string [date-time]',
                        has_3rd_party_audio: 'boolean',
                        has_pstn: 'boolean',
                        has_recording: 'boolean',
                        has_screen_share: 'boolean',
                        has_sip: 'boolean',
                        has_video: 'boolean',
                        has_voip: 'boolean',
                        host: 'string',
                        id: 'integer',
                        participants: 'integer',
                        start_time: 'string [date-time]',
                        topic: 'string',
                        user_type: 'string',
                        uuid: 'string [uuid]',
                      },
                    ],
                    next_page_token: 'string',
                    page_count: 'integer',
                    page_size: 'integer',
                    to: 'string [date]',
                    total_records: 'integer',
                  },
                },
              },
              schema: resolver(
                z.intersection(
                  z.intersection(
                    z.object({
                      from: z.iso
                        .date()
                        .meta({ description: "Start date for this report in 'yyyy-mm-dd' format." })
                        .exactOptional(),
                      to: z.iso
                        .date()
                        .meta({ description: "End date for this report in 'yyyy-mm-dd' format." })
                        .exactOptional(),
                    }),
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
                        page_size: z
                          .int()
                          .max(300)
                          .default(30)
                          .meta({
                            description: 'The number of records returned within a single API call.',
                          })
                          .exactOptional(),
                        total_records: z
                          .int()
                          .meta({
                            description: 'The number of all records available across pages.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Pagination object.' }),
                  ),
                  z.object({
                    meetings: z
                      .array(
                        z
                          .object({
                            custom_keys: z
                              .array(
                                z.object({
                                  key: z
                                    .string()
                                    .max(64)
                                    .meta({
                                      description: 'Custom key associated with the meeting.',
                                    })
                                    .exactOptional(),
                                  value: z
                                    .string()
                                    .max(256)
                                    .meta({
                                      description:
                                        'Value of the custom key associated with the meeting.',
                                    })
                                    .exactOptional(),
                                }),
                              )
                              .max(10)
                              .meta({
                                description: 'Custom keys and values assigned to the meeting.',
                              })
                              .exactOptional(),
                            dept: z
                              .string()
                              .meta({ description: 'Department of the host.' })
                              .exactOptional(),
                            duration: z
                              .string()
                              .meta({
                                description:
                                  'Meeting duration. Formatted as hh:mm:ss, for example: `16:08` for 16 minutes and 8 seconds.',
                              })
                              .exactOptional(),
                            email: z
                              .string()
                              .meta({ description: 'Email address of the host.' })
                              .exactOptional(),
                            end_time: z.iso
                              .datetime({ offset: true })
                              .meta({ description: 'Meeting end time.' })
                              .exactOptional(),
                            has_3rd_party_audio: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
                              })
                              .exactOptional(),
                            has_pstn: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates whether or not the PSTN was used in the meeting.',
                              })
                              .exactOptional(),
                            has_recording: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates whether or not the recording feature was used in the meeting. ',
                              })
                              .exactOptional(),
                            has_screen_share: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates whether or not screenshare feature was used in the meeting.',
                              })
                              .exactOptional(),
                            has_sip: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates whether or not someone joined the meeting using SIP.',
                              })
                              .exactOptional(),
                            has_video: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates whether or not video was used in the meeting.',
                              })
                              .exactOptional(),
                            has_voip: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates whether or not VoIP was used in the meeting.',
                              })
                              .exactOptional(),
                            host: z
                              .string()
                              .meta({ description: 'Host display name.' })
                              .exactOptional(),
                            id: z
                              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                              .transform((val) => BigInt(val))
                              .pipe(z.int64())
                              .meta({
                                description:
                                  '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                              })
                              .exactOptional(),
                            in_room_participants: z
                              .int()
                              .meta({
                                description: 'The number of Zoom Room participants in the meeting.',
                              })
                              .exactOptional(),
                            participants: z
                              .int()
                              .meta({ description: 'Meeting participant count.' })
                              .exactOptional(),
                            start_time: z.iso
                              .datetime({ offset: true })
                              .meta({ description: 'Meeting start time.' })
                              .exactOptional(),
                            topic: z
                              .string()
                              .meta({ description: 'Meeting topic.' })
                              .exactOptional(),
                            tracking_fields: z
                              .array(
                                z.object({
                                  field: z
                                    .string()
                                    .max(64)
                                    .meta({ description: 'Label of the tracking field.' })
                                    .exactOptional(),
                                  value: z
                                    .string()
                                    .max(256)
                                    .meta({ description: 'Value of the tracking field.' })
                                    .exactOptional(),
                                }),
                              )
                              .meta({
                                description: 'Tracking fields and values assigned to the meeting.',
                              })
                              .exactOptional(),
                            user_type: z
                              .string()
                              .meta({ description: 'License type of the user.' })
                              .exactOptional(),
                            uuid: z
                              .uuid()
                              .meta({
                                description:
                                  "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'Meeting metric details.' }),
                      )
                      .meta({ description: 'Array of meeting objects.' })
                      .exactOptional(),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    z.object({
                      from: z.iso
                        .date()
                        .meta({ description: "Start date for this report in 'yyyy-mm-dd' format." })
                        .exactOptional(),
                      to: z.iso
                        .date()
                        .meta({ description: "End date for this report in 'yyyy-mm-dd' format." })
                        .exactOptional(),
                    }),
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
                        page_size: z
                          .int()
                          .max(300)
                          .default(30)
                          .meta({
                            description: 'The number of records returned within a single API call.',
                          })
                          .exactOptional(),
                        total_records: z
                          .int()
                          .meta({
                            description: 'The number of all records available across pages.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Pagination object.' }),
                  ),
                  z.object({
                    meetings: z
                      .array(
                        z
                          .object({
                            custom_keys: z
                              .array(
                                z.object({
                                  key: z
                                    .string()
                                    .max(64)
                                    .meta({
                                      description: 'Custom key associated with the meeting.',
                                    })
                                    .exactOptional(),
                                  value: z
                                    .string()
                                    .max(256)
                                    .meta({
                                      description:
                                        'Value of the custom key associated with the meeting.',
                                    })
                                    .exactOptional(),
                                }),
                              )
                              .max(10)
                              .meta({
                                description: 'Custom keys and values assigned to the meeting.',
                              })
                              .exactOptional(),
                            dept: z
                              .string()
                              .meta({ description: 'Department of the host.' })
                              .exactOptional(),
                            duration: z
                              .string()
                              .meta({
                                description:
                                  'Meeting duration. Formatted as hh:mm:ss, for example: `16:08` for 16 minutes and 8 seconds.',
                              })
                              .exactOptional(),
                            email: z
                              .string()
                              .meta({ description: 'Email address of the host.' })
                              .exactOptional(),
                            end_time: z.iso
                              .datetime({ offset: true })
                              .meta({ description: 'Meeting end time.' })
                              .exactOptional(),
                            has_3rd_party_audio: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
                              })
                              .exactOptional(),
                            has_pstn: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates whether or not the PSTN was used in the meeting.',
                              })
                              .exactOptional(),
                            has_recording: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates whether or not the recording feature was used in the meeting. ',
                              })
                              .exactOptional(),
                            has_screen_share: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates whether or not screenshare feature was used in the meeting.',
                              })
                              .exactOptional(),
                            has_sip: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates whether or not someone joined the meeting using SIP.',
                              })
                              .exactOptional(),
                            has_video: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates whether or not video was used in the meeting.',
                              })
                              .exactOptional(),
                            has_voip: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates whether or not VoIP was used in the meeting.',
                              })
                              .exactOptional(),
                            host: z
                              .string()
                              .meta({ description: 'Host display name.' })
                              .exactOptional(),
                            id: z
                              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                              .transform((val) => BigInt(val))
                              .pipe(z.int64())
                              .meta({
                                description:
                                  '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                              })
                              .exactOptional(),
                            in_room_participants: z
                              .int()
                              .meta({
                                description: 'The number of Zoom Room participants in the meeting.',
                              })
                              .exactOptional(),
                            participants: z
                              .int()
                              .meta({ description: 'Meeting participant count.' })
                              .exactOptional(),
                            start_time: z.iso
                              .datetime({ offset: true })
                              .meta({ description: 'Meeting start time.' })
                              .exactOptional(),
                            topic: z
                              .string()
                              .meta({ description: 'Meeting topic.' })
                              .exactOptional(),
                            tracking_fields: z
                              .array(
                                z.object({
                                  field: z
                                    .string()
                                    .max(64)
                                    .meta({ description: 'Label of the tracking field.' })
                                    .exactOptional(),
                                  value: z
                                    .string()
                                    .max(256)
                                    .meta({ description: 'Value of the tracking field.' })
                                    .exactOptional(),
                                }),
                              )
                              .meta({
                                description: 'Tracking fields and values assigned to the meeting.',
                              })
                              .exactOptional(),
                            user_type: z
                              .string()
                              .meta({ description: 'License type of the user.' })
                              .exactOptional(),
                            uuid: z
                              .uuid()
                              .meta({
                                description:
                                  "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'Meeting metric details.' }),
                      )
                      .meta({ description: 'Array of meeting objects.' })
                      .exactOptional(),
                  }),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200`<br>\nMeetings returned.<br>\nOnly available for paid accounts that have dashboard feature enabled.',
        },
        '300': {
          description: '**Error Code:** `300`<br>\nThe next page token is invalid or expired.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'List meetings',
      tags: ['Dashboards'],
    }),
    validator(
      'query',
      z.object({
        type: z.enum(['past', 'pastOne', 'live']).default('live').exactOptional(),
        from: z.iso.date(),
        to: z.iso.date(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(30)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
        include_fields: z.literal('tracking_fields').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/meetings/:meetingId',
    describeRoute({
      description:
        'Get details on live or past meetings. This overview will show if features such as audio, video, screen sharing, and recording were being used in the meeting. You can also see the license types of each user on your account.<br> You can specify a monthly date range for the dashboard data using the `from` and `to` query parameters. The month should fall within the last six months.  <br>\n**Scopes:** `dashboard_meetings:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:** <br>\n* Business or a higher plan.',
      operationId: 'dashboardMeetingDetail',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    duration: '30:00',
                    email: 'so@djkfsfj.gh',
                    end_time: '2007-06-16T16:59:42.078Z',
                    has_3rd_party_audio: false,
                    has_pstn: false,
                    has_recording: false,
                    has_screen_share: false,
                    has_sip: false,
                    has_video: false,
                    has_voip: false,
                    host: 'cool host',
                    id: 33281536,
                    in_room_participants: 3,
                    participants: 4874645,
                    start_time: '2007-06-16T16:55:42.078Z',
                    topic: 'My meeting',
                    user_type: 'Pro|Webinar100',
                    uuid: 'carreter@-2c9b447f3',
                  },
                },
              },
              schema: resolver(
                z
                  .object({
                    custom_keys: z
                      .array(
                        z.object({
                          key: z
                            .string()
                            .max(64)
                            .meta({ description: 'Custom key associated with the meetinh.' })
                            .exactOptional(),
                          value: z
                            .string()
                            .max(256)
                            .meta({
                              description: 'Value of the custom key associated with the meeting.',
                            })
                            .exactOptional(),
                        }),
                      )
                      .max(10)
                      .meta({ description: 'Custom keys and values assigned to the meeting.' })
                      .exactOptional(),
                    dept: z
                      .string()
                      .meta({ description: 'Department of the host.' })
                      .exactOptional(),
                    duration: z.string().meta({ description: 'Meeting duration.' }).exactOptional(),
                    email: z
                      .string()
                      .meta({ description: 'Email address of the host.' })
                      .exactOptional(),
                    end_time: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'Meeting end time.' })
                      .exactOptional(),
                    has_3rd_party_audio: z
                      .boolean()
                      .meta({
                        description:
                          'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
                      })
                      .exactOptional(),
                    has_pstn: z
                      .boolean()
                      .meta({
                        description: 'Indicates whether or not the PSTN was used in the meeting.',
                      })
                      .exactOptional(),
                    has_recording: z
                      .boolean()
                      .meta({
                        description:
                          'Indicates whether or not the recording feature was used in the meeting. ',
                      })
                      .exactOptional(),
                    has_screen_share: z
                      .boolean()
                      .meta({
                        description:
                          'Indicates whether or not screenshare feature was used in the meeting.',
                      })
                      .exactOptional(),
                    has_sip: z
                      .boolean()
                      .meta({
                        description:
                          'Indicates whether or not someone joined the meeting using SIP.',
                      })
                      .exactOptional(),
                    has_video: z
                      .boolean()
                      .meta({
                        description: 'Indicates whether or not video was used in the meeting.',
                      })
                      .exactOptional(),
                    has_voip: z
                      .boolean()
                      .meta({
                        description: 'Indicates whether or not VoIP was used in the meeting.',
                      })
                      .exactOptional(),
                    host: z.string().meta({ description: 'Host display name.' }).exactOptional(),
                    id: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({
                        description:
                          '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                      })
                      .exactOptional(),
                    in_room_participants: z
                      .int()
                      .meta({ description: 'The number of Zoom Room participants in the meeting.' })
                      .exactOptional(),
                    participants: z
                      .int()
                      .meta({ description: 'Meeting participant count.' })
                      .exactOptional(),
                    start_time: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'Meeting start time.' })
                      .exactOptional(),
                    topic: z.string().meta({ description: 'Meeting topic.' }).exactOptional(),
                    user_type: z
                      .string()
                      .meta({ description: 'License type of the user.' })
                      .exactOptional(),
                    uuid: z
                      .uuid()
                      .meta({
                        description:
                          "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Meeting metric details.' }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z
                  .object({
                    custom_keys: z
                      .array(
                        z.object({
                          key: z
                            .string()
                            .max(64)
                            .meta({ description: 'Custom key associated with the meetinh.' })
                            .exactOptional(),
                          value: z
                            .string()
                            .max(256)
                            .meta({
                              description: 'Value of the custom key associated with the meeting.',
                            })
                            .exactOptional(),
                        }),
                      )
                      .max(10)
                      .meta({ description: 'Custom keys and values assigned to the meeting.' })
                      .exactOptional(),
                    dept: z
                      .string()
                      .meta({ description: 'Department of the host.' })
                      .exactOptional(),
                    duration: z.string().meta({ description: 'Meeting duration.' }).exactOptional(),
                    email: z
                      .string()
                      .meta({ description: 'Email address of the host.' })
                      .exactOptional(),
                    end_time: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'Meeting end time.' })
                      .exactOptional(),
                    has_3rd_party_audio: z
                      .boolean()
                      .meta({
                        description:
                          'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
                      })
                      .exactOptional(),
                    has_pstn: z
                      .boolean()
                      .meta({
                        description: 'Indicates whether or not the PSTN was used in the meeting.',
                      })
                      .exactOptional(),
                    has_recording: z
                      .boolean()
                      .meta({
                        description:
                          'Indicates whether or not the recording feature was used in the meeting. ',
                      })
                      .exactOptional(),
                    has_screen_share: z
                      .boolean()
                      .meta({
                        description:
                          'Indicates whether or not screenshare feature was used in the meeting.',
                      })
                      .exactOptional(),
                    has_sip: z
                      .boolean()
                      .meta({
                        description:
                          'Indicates whether or not someone joined the meeting using SIP.',
                      })
                      .exactOptional(),
                    has_video: z
                      .boolean()
                      .meta({
                        description: 'Indicates whether or not video was used in the meeting.',
                      })
                      .exactOptional(),
                    has_voip: z
                      .boolean()
                      .meta({
                        description: 'Indicates whether or not VoIP was used in the meeting.',
                      })
                      .exactOptional(),
                    host: z.string().meta({ description: 'Host display name.' }).exactOptional(),
                    id: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({
                        description:
                          '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                      })
                      .exactOptional(),
                    in_room_participants: z
                      .int()
                      .meta({ description: 'The number of Zoom Room participants in the meeting.' })
                      .exactOptional(),
                    participants: z
                      .int()
                      .meta({ description: 'Meeting participant count.' })
                      .exactOptional(),
                    start_time: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'Meeting start time.' })
                      .exactOptional(),
                    topic: z.string().meta({ description: 'Meeting topic.' }).exactOptional(),
                    user_type: z
                      .string()
                      .meta({ description: 'License type of the user.' })
                      .exactOptional(),
                    uuid: z
                      .uuid()
                      .meta({
                        description:
                          "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Meeting metric details.' }),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200`<br>\nMeeting returned.<br>\nOnly available for paid accounts that have enabled the dashboard feature.',
        },
        '300': {
          description: '**Error Code:** `300`<br>\nCan not access webinar info, {meetingId}.',
        },
        '404': {
          description:
            "**HTTP Status Code:** `404`<br>\n**Error Code:** `3001`<br>\nMeeting ID is invalid or the meeting has not ended yet.<br>\nThis meeting's details are not available.\n",
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get meeting details',
      tags: ['Dashboards'],
    }),
    validator('param', z.object({ meetingId: z.string() })),
    validator(
      'query',
      z.object({ type: z.enum(['past', 'pastOne', 'live']).default('live').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/meetings/:meetingId/participants',
    describeRoute({
      description:
        'Get a list of participants from live or past meetings.<br><br>\nIf you do not provide the `type` query parameter, the default value will be set to `live` and thus, you will only see metrics for participants in a live meeting, if any meeting is currently being conducted. To view metrics on past meeting participants, provide the appropriate value for `type`. <br> You can specify a monthly date range for the dashboard data using the `from` and `to` query parameters. The month should fall within the last six months.\n\n**Scopes:** `dashboard_meetings:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:** Business or a higher plan.',
      operationId: 'dashboardMeetingParticipants',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    next_page_token: '',
                    page_count: 1,
                    page_size: 30,
                    participants: [
                      {
                        camera: 'FaceTime HD Camera',
                        connection_type: 'P2P',
                        data_center: 'SC',
                        device: 'WIN',
                        domain: 'Dojo-workspace',
                        harddisk_id: 'sed proident in',
                        id: 'd52f19c548b88490b5d16fcbd38',
                        ip_address: '127.0.0.1',
                        join_time: '2019-09-07T13:15:02.837Z',
                        leave_reason: 'Dojo left the meeting.<br>Reason: Host ended the meeting.',
                        leave_time: '2019-09-07T13:15:09.837Z',
                        location: 'New York',
                        mac_addr: ' 00:0a:95:9d:68:16',
                        microphone: 'Plantronics BT600',
                        network_type: 'Wired',
                        pc_name: "dojo's pc",
                        recording: false,
                        share_application: false,
                        share_desktop: true,
                        share_whiteboard: true,
                        speaker: 'Plantronics BT600',
                        status: 'in_waiting_room',
                        user_id: '32dsfsd4g5gd',
                        user_name: 'dojo',
                        version: '4.4.55383.0716',
                      },
                      {
                        connection_type: 'UDP',
                        data_center: 'SC',
                        device: 'Android',
                        domain: 'Rea-workspace',
                        harddisk_id: '',
                        id: 'z8aaaaaaCfp8uQ',
                        ip_address: '120.000.000',
                        join_time: '2019-08-02T15:31:48Z',
                        leave_reason: 'Rea left the meeting.<br>Reason: Host closed the meeting.',
                        leave_time: '2019-08-02T16:04:12Z',
                        location: 'San Jose (US)',
                        mac_addr: '',
                        network_type: 'Wifi',
                        pc_name: "Rea's PC",
                        recording: false,
                        share_application: false,
                        share_desktop: false,
                        share_whiteboard: false,
                        user_id: '1670000000',
                        user_name: 'Rea',
                        version: '4.4.55383.0716',
                      },
                    ],
                    total_records: 2,
                  },
                },
              },
              schema: resolver(
                z.intersection(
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
                        .meta({ description: 'The number of pages returned for the request made.' })
                        .exactOptional(),
                      page_size: z
                        .int()
                        .max(300)
                        .default(30)
                        .meta({
                          description: 'The number of records returned within a single API call.',
                        })
                        .exactOptional(),
                      total_records: z
                        .int()
                        .meta({ description: 'The number of all records available across pages.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Pagination object.' }),
                  z.object({
                    participants: z
                      .array(
                        z.object({
                          audio_quality: z
                            .enum([' ', 'good', 'fair', 'poor', 'bad'])
                            .meta({ description: 'Audio quality of the participant.' })
                            .exactOptional(),
                          camera: z
                            .string()
                            .meta({
                              description:
                                'The type of camera used by participant during the meeting.',
                            })
                            .exactOptional(),
                          connection_type: z
                            .string()
                            .meta({ description: 'Participant connection type.' })
                            .exactOptional(),
                          customer_key: z
                            .string()
                            .max(15)
                            .meta({
                              description:
                                'Another identifier for the participant. Can be a number or characters, maximum length of 15 characters. ',
                            })
                            .exactOptional(),
                          data_center: z
                            .string()
                            .meta({
                              description:
                                "Data Center where participant's meeting data is stored.",
                            })
                            .exactOptional(),
                          device: z
                            .string()
                            .meta({
                              description:
                                'The type of device using which the participant joined the meeting. The possible values for this field are:\n* `Phone`: Participant joined via PSTN.\n* `H.323/SIP`: Participant joined via an H.323 or SIP device.\n* `Windows`: Participant joined via VoIP using a Windows device.\n* `Mac`: Participant joined via VoIP using a Mac device.\n* `iOS`: Participant joined via VoIP using an iOS device.\n* `Android`: Participant joined via VoIP using an Android device.',
                            })
                            .exactOptional(),
                          domain: z
                            .string()
                            .meta({ description: "Participant's PC domain." })
                            .exactOptional(),
                          email: z
                            .email()
                            .meta({ description: 'Email address of the participant.' })
                            .exactOptional(),
                          harddisk_id: z
                            .string()
                            .meta({ description: "Participant's hard disk ID." })
                            .exactOptional(),
                          id: z
                            .uuid()
                            .meta({
                              description:
                                'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
                            })
                            .exactOptional(),
                          in_room_participants: z
                            .int()
                            .meta({
                              description: 'The number of participants who joined via Zoom Room.',
                            })
                            .exactOptional(),
                          ip_address: z
                            .string()
                            .meta({ description: "Participant's IP address." })
                            .exactOptional(),
                          join_time: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description: 'The time at which participant joined the meeting.',
                            })
                            .exactOptional(),
                          leave_reason: z
                            .string()
                            .meta({
                              description: 'Possible reasons for why participant left the meeting.',
                            })
                            .exactOptional(),
                          leave_time: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description:
                                'The time at which a participant left the meeting. For live meetings, this field will only be returned if a participant has left the ongoing meeting.',
                            })
                            .exactOptional(),
                          location: z
                            .string()
                            .meta({ description: "Participant's location." })
                            .exactOptional(),
                          mac_addr: z
                            .string()
                            .meta({ description: "Participant's MAC address." })
                            .exactOptional(),
                          microphone: z
                            .string()
                            .meta({
                              description:
                                'The type of Microphone that participant used during the meeting.',
                            })
                            .exactOptional(),
                          network_type: z
                            .enum(['Wired', 'Wifi', 'PPP', 'Cellular (3G and 4G)', 'Others'])
                            .meta({ description: "Participant's network type." })
                            .exactOptional(),
                          pc_name: z
                            .string()
                            .meta({ description: "Name of Participant's PC." })
                            .exactOptional(),
                          recording: z
                            .boolean()
                            .meta({
                              description:
                                'Indicates whether or not recording was used during the meeting.',
                            })
                            .exactOptional(),
                          registrant_id: z
                            .string()
                            .meta({
                              description:
                                'Unique identifier of the registrant. This field is only returned if you entered "registrant_id" as the value of `include_fields` query parameter. This is not supported for `live` meeting types.',
                            })
                            .exactOptional(),
                          screen_share_quality: z
                            .enum([' ', 'good', 'fair', 'poor', 'bad'])
                            .meta({ description: 'Screen share quality of the participant.' })
                            .exactOptional(),
                          share_application: z
                            .boolean()
                            .meta({
                              description:
                                'Indicates whether or not a user selected to share an iPhone/iPad app during the screenshare. ',
                            })
                            .exactOptional(),
                          share_desktop: z
                            .boolean()
                            .meta({
                              description:
                                'Indicates whether or not a user selected to share their desktop during the screenshare. ',
                            })
                            .exactOptional(),
                          share_whiteboard: z
                            .boolean()
                            .meta({
                              description:
                                'Indicates whether or not a user selected to share their whiteboard during the screenshare. ',
                            })
                            .exactOptional(),
                          speaker: z
                            .string()
                            .meta({
                              description:
                                'The type of speaker participant used during the meeting.',
                            })
                            .exactOptional(),
                          status: z
                            .enum(['in_meeting', 'in_waiting_room'])
                            .meta({
                              description:
                                'Indicates whether the participant is in the waiting room or in the meeting. \n\nThe value of this field can be `in_meeting` or `in_waiting_room`.',
                            })
                            .exactOptional(),
                          user_id: z
                            .string()
                            .meta({
                              description:
                                'Participant ID. This is a unique ID assigned to the participant joining a meeting and is valid for that meeting only.',
                            })
                            .exactOptional(),
                          user_name: z
                            .string()
                            .meta({ description: 'Participant display name.' })
                            .exactOptional(),
                          version: z
                            .string()
                            .meta({ description: "Participant's Zoom Client version." })
                            .exactOptional(),
                          video_quality: z
                            .enum([' ', 'good', 'fair', 'poor', 'bad'])
                            .meta({ description: 'Video quality of the participant.' })
                            .exactOptional(),
                        }),
                      )
                      .meta({
                        description:
                          'Array of participant session objects. If a participant left a meeting and rejoined the same meeting, their information will appear multiple times (as many times as they joined the meeting).',
                      })
                      .exactOptional(),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.intersection(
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
                        .meta({ description: 'The number of pages returned for the request made.' })
                        .exactOptional(),
                      page_size: z
                        .int()
                        .max(300)
                        .default(30)
                        .meta({
                          description: 'The number of records returned within a single API call.',
                        })
                        .exactOptional(),
                      total_records: z
                        .int()
                        .meta({ description: 'The number of all records available across pages.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Pagination object.' }),
                  z.object({
                    participants: z
                      .array(
                        z.object({
                          audio_quality: z
                            .enum([' ', 'good', 'fair', 'poor', 'bad'])
                            .meta({ description: 'Audio quality of the participant.' })
                            .exactOptional(),
                          camera: z
                            .string()
                            .meta({
                              description:
                                'The type of camera used by participant during the meeting.',
                            })
                            .exactOptional(),
                          connection_type: z
                            .string()
                            .meta({ description: 'Participant connection type.' })
                            .exactOptional(),
                          customer_key: z
                            .string()
                            .max(15)
                            .meta({
                              description:
                                'Another identifier for the participant. Can be a number or characters, maximum length of 15 characters. ',
                            })
                            .exactOptional(),
                          data_center: z
                            .string()
                            .meta({
                              description:
                                "Data Center where participant's meeting data is stored.",
                            })
                            .exactOptional(),
                          device: z
                            .string()
                            .meta({
                              description:
                                'The type of device using which the participant joined the meeting. The possible values for this field are:\n* `Phone`: Participant joined via PSTN.\n* `H.323/SIP`: Participant joined via an H.323 or SIP device.\n* `Windows`: Participant joined via VoIP using a Windows device.\n* `Mac`: Participant joined via VoIP using a Mac device.\n* `iOS`: Participant joined via VoIP using an iOS device.\n* `Android`: Participant joined via VoIP using an Android device.',
                            })
                            .exactOptional(),
                          domain: z
                            .string()
                            .meta({ description: "Participant's PC domain." })
                            .exactOptional(),
                          email: z
                            .email()
                            .meta({ description: 'Email address of the participant.' })
                            .exactOptional(),
                          harddisk_id: z
                            .string()
                            .meta({ description: "Participant's hard disk ID." })
                            .exactOptional(),
                          id: z
                            .uuid()
                            .meta({
                              description:
                                'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
                            })
                            .exactOptional(),
                          in_room_participants: z
                            .int()
                            .meta({
                              description: 'The number of participants who joined via Zoom Room.',
                            })
                            .exactOptional(),
                          ip_address: z
                            .string()
                            .meta({ description: "Participant's IP address." })
                            .exactOptional(),
                          join_time: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description: 'The time at which participant joined the meeting.',
                            })
                            .exactOptional(),
                          leave_reason: z
                            .string()
                            .meta({
                              description: 'Possible reasons for why participant left the meeting.',
                            })
                            .exactOptional(),
                          leave_time: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description:
                                'The time at which a participant left the meeting. For live meetings, this field will only be returned if a participant has left the ongoing meeting.',
                            })
                            .exactOptional(),
                          location: z
                            .string()
                            .meta({ description: "Participant's location." })
                            .exactOptional(),
                          mac_addr: z
                            .string()
                            .meta({ description: "Participant's MAC address." })
                            .exactOptional(),
                          microphone: z
                            .string()
                            .meta({
                              description:
                                'The type of Microphone that participant used during the meeting.',
                            })
                            .exactOptional(),
                          network_type: z
                            .enum(['Wired', 'Wifi', 'PPP', 'Cellular (3G and 4G)', 'Others'])
                            .meta({ description: "Participant's network type." })
                            .exactOptional(),
                          pc_name: z
                            .string()
                            .meta({ description: "Name of Participant's PC." })
                            .exactOptional(),
                          recording: z
                            .boolean()
                            .meta({
                              description:
                                'Indicates whether or not recording was used during the meeting.',
                            })
                            .exactOptional(),
                          registrant_id: z
                            .string()
                            .meta({
                              description:
                                'Unique identifier of the registrant. This field is only returned if you entered "registrant_id" as the value of `include_fields` query parameter. This is not supported for `live` meeting types.',
                            })
                            .exactOptional(),
                          screen_share_quality: z
                            .enum([' ', 'good', 'fair', 'poor', 'bad'])
                            .meta({ description: 'Screen share quality of the participant.' })
                            .exactOptional(),
                          share_application: z
                            .boolean()
                            .meta({
                              description:
                                'Indicates whether or not a user selected to share an iPhone/iPad app during the screenshare. ',
                            })
                            .exactOptional(),
                          share_desktop: z
                            .boolean()
                            .meta({
                              description:
                                'Indicates whether or not a user selected to share their desktop during the screenshare. ',
                            })
                            .exactOptional(),
                          share_whiteboard: z
                            .boolean()
                            .meta({
                              description:
                                'Indicates whether or not a user selected to share their whiteboard during the screenshare. ',
                            })
                            .exactOptional(),
                          speaker: z
                            .string()
                            .meta({
                              description:
                                'The type of speaker participant used during the meeting.',
                            })
                            .exactOptional(),
                          status: z
                            .enum(['in_meeting', 'in_waiting_room'])
                            .meta({
                              description:
                                'Indicates whether the participant is in the waiting room or in the meeting. \n\nThe value of this field can be `in_meeting` or `in_waiting_room`.',
                            })
                            .exactOptional(),
                          user_id: z
                            .string()
                            .meta({
                              description:
                                'Participant ID. This is a unique ID assigned to the participant joining a meeting and is valid for that meeting only.',
                            })
                            .exactOptional(),
                          user_name: z
                            .string()
                            .meta({ description: 'Participant display name.' })
                            .exactOptional(),
                          version: z
                            .string()
                            .meta({ description: "Participant's Zoom Client version." })
                            .exactOptional(),
                          video_quality: z
                            .enum([' ', 'good', 'fair', 'poor', 'bad'])
                            .meta({ description: 'Video quality of the participant.' })
                            .exactOptional(),
                        }),
                      )
                      .meta({
                        description:
                          'Array of participant session objects. If a participant left a meeting and rejoined the same meeting, their information will appear multiple times (as many times as they joined the meeting).',
                      })
                      .exactOptional(),
                  }),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200`<br>\nMeeting participants returned.<br>\nOnly available for paid accounts that have enabled the dashboard feature.',
        },
        '300': {
          description:
            '**Error Code:** `300`<br>\nCan not access webinar info.<br>\n{meetingId} or the next page token is either invalid or expired.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\n**Error Code:** `3001`<br>\nMeeting ID is invalid or has not ended.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'List meeting participants',
      tags: ['Dashboards'],
    }),
    validator('param', z.object({ meetingId: z.string() })),
    validator(
      'query',
      z.object({
        type: z.enum(['past', 'pastOne', 'live']).default('live').exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(30)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
        include_fields: z.literal('registrant_id').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/meetings/:meetingId/participants/qos',
    describeRoute({
      description:
        'Get a list of meeting participants from live or past meetings along with the quality of service they recieve during the meeting such as connection quality for sending/receiving video, audio, and shared content.<br>If you do not provide the `type` query parameter, the default value will be set to `live` and thus, you will only see metrics for participants in a live meeting, if any meeting is currently being conducted. To view metrics on past meeting participants, provide the appropriate value for `type`.<br> <br> You can specify a monthly date range for the dashboard data using the `from` and `to` query parameters. The month should fall within the last six months.<br><br>\n**Scopes:** `dashboard_meetings:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:** <br>\n* Business or a higher plan.',
      operationId: 'dashboardMeetingParticipantsQOS',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    next_page_token: 'string',
                    page_count: 'integer [int64]',
                    page_size: 'integer',
                    participants: [
                      {
                        device: 'string',
                        domain: 'string',
                        harddisk_id: 'string',
                        ip_address: 'string',
                        join_time: 'string [date-time]',
                        leave_time: 'string [date-time]',
                        location: 'string',
                        mac_addr: 'string',
                        pc_name: 'string',
                        user_id: 'string [uuid]',
                        user_name: 'string',
                        user_qos: [
                          {
                            as_input: {
                              avg_loss: 'string',
                              bitrate: 'string',
                              frame_rate: 'string',
                              jitter: 'string',
                              latency: 'string',
                              max_loss: 'string',
                              resolution: 'string',
                            },
                            as_output: {
                              avg_loss: 'string',
                              bitrate: 'string',
                              frame_rate: 'string',
                              jitter: 'string',
                              latency: 'string',
                              max_loss: 'string',
                              resolution: 'string',
                            },
                            audio_input: {
                              avg_loss: 'string',
                              bitrate: 'string',
                              jitter: 'string',
                              latency: 'string',
                              max_loss: 'string',
                            },
                            audio_output: {
                              avg_loss: 'string',
                              bitrate: 'string',
                              jitter: 'string',
                              latency: 'string',
                              max_loss: 'string',
                            },
                            cpu_usage: {
                              system_max_cpu_usage: 'string',
                              zoom_avg_cpu_usage: 'string',
                              zoom_max_cpu_usage: 'string',
                              zoom_min_cpu_usage: 'string',
                            },
                            date_time: 'string [date-time]',
                            video_input: {
                              avg_loss: 'string',
                              bitrate: 'string',
                              frame_rate: 'string',
                              jitter: 'string',
                              latency: 'string',
                              max_loss: 'string',
                              resolution: 'string',
                            },
                            video_output: {
                              avg_loss: 'string',
                              bitrate: 'string',
                              frame_rate: 'string',
                              jitter: 'string',
                              latency: 'string',
                              max_loss: 'string',
                              resolution: 'string',
                            },
                          },
                        ],
                        version: 'string',
                      },
                    ],
                    total_records: 'integer [int64]',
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
                              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceed the current page size. The expiration period for this token is 15 minutes.',
                          })
                          .exactOptional(),
                        page_count: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description: 'The number of pages returned for the request made.',
                          })
                          .exactOptional(),
                        page_size: z
                          .int()
                          .max(10)
                          .default(1)
                          .meta({ description: 'The number of items per page.' })
                          .exactOptional(),
                        total_records: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description: 'The number of all records available across pages.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Pagination object.' }),
                    z.object({
                      participants: z
                        .array(
                          z
                            .object({
                              device: z
                                .string()
                                .meta({
                                  description:
                                    'The type of device using which the participant joined the meeting.',
                                })
                                .exactOptional(),
                              domain: z
                                .string()
                                .meta({ description: "Participant's PC domain." })
                                .exactOptional(),
                              harddisk_id: z
                                .string()
                                .meta({ description: "Participant's hard disk ID." })
                                .exactOptional(),
                              ip_address: z
                                .string()
                                .meta({ description: "Participant's IP address." })
                                .exactOptional(),
                              join_time: z.iso
                                .datetime({ offset: true })
                                .meta({
                                  description: 'The time at which participant joined the meeting.',
                                })
                                .exactOptional(),
                              leave_time: z.iso
                                .datetime({ offset: true })
                                .meta({
                                  description: 'The time at which participant left the meeting.',
                                })
                                .exactOptional(),
                              location: z
                                .string()
                                .meta({ description: "Participant's location." })
                                .exactOptional(),
                              mac_addr: z
                                .string()
                                .meta({ description: "Participant's MAC address." })
                                .exactOptional(),
                              pc_name: z
                                .string()
                                .meta({ description: "Participant's PC name." })
                                .exactOptional(),
                              user_id: z
                                .uuid()
                                .meta({ description: 'Participant ID.' })
                                .exactOptional(),
                              user_name: z
                                .string()
                                .meta({ description: 'Participant display name.' })
                                .exactOptional(),
                              user_qos: z
                                .array(
                                  z.object({
                                    as_device_from_crc: z
                                      .object({
                                        avg_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                          })
                                          .exactOptional(),
                                        bitrate: z
                                          .string()
                                          .meta({
                                            description:
                                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                          })
                                          .exactOptional(),
                                        jitter: z
                                          .string()
                                          .meta({
                                            description:
                                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        latency: z
                                          .string()
                                          .meta({
                                            description:
                                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        max_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'QoS metrics on screen shares by a participant who joined the meeting via a Cloud Room Connector.',
                                      })
                                      .exactOptional(),
                                    as_device_to_crc: z
                                      .object({
                                        avg_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                          })
                                          .exactOptional(),
                                        bitrate: z
                                          .string()
                                          .meta({
                                            description:
                                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                          })
                                          .exactOptional(),
                                        jitter: z
                                          .string()
                                          .meta({
                                            description:
                                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        latency: z
                                          .string()
                                          .meta({
                                            description:
                                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        max_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'QoS metrics on screen shares output being received by a participant who joined the meeting via a Cloud Room Connector.',
                                      })
                                      .exactOptional(),
                                    as_input: z
                                      .intersection(
                                        z
                                          .object({
                                            avg_loss: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              })
                                              .exactOptional(),
                                            bitrate: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              })
                                              .exactOptional(),
                                            jitter: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              })
                                              .exactOptional(),
                                            latency: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              })
                                              .exactOptional(),
                                            max_loss: z
                                              .string()
                                              .meta({
                                                description:
                                                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              })
                                              .exactOptional(),
                                          })
                                          .meta({ description: 'Quality of Service object.' }),
                                        z.object({
                                          frame_rate: z
                                            .string()
                                            .meta({
                                              description:
                                                'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                            })
                                            .exactOptional(),
                                          resolution: z
                                            .string()
                                            .meta({
                                              description:
                                                'The number of pixels in each dimension that can be displayed by your video camera.',
                                            })
                                            .exactOptional(),
                                        }),
                                      )
                                      .meta({ description: 'Quality of service object.' })
                                      .exactOptional(),
                                    as_output: z
                                      .intersection(
                                        z
                                          .object({
                                            avg_loss: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              })
                                              .exactOptional(),
                                            bitrate: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              })
                                              .exactOptional(),
                                            jitter: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              })
                                              .exactOptional(),
                                            latency: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              })
                                              .exactOptional(),
                                            max_loss: z
                                              .string()
                                              .meta({
                                                description:
                                                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              })
                                              .exactOptional(),
                                          })
                                          .meta({ description: 'Quality of Service object.' }),
                                        z.object({
                                          frame_rate: z
                                            .string()
                                            .meta({
                                              description:
                                                'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                            })
                                            .exactOptional(),
                                          resolution: z
                                            .string()
                                            .meta({
                                              description:
                                                'The number of pixels in each dimension that can be displayed by your video camera.',
                                            })
                                            .exactOptional(),
                                        }),
                                      )
                                      .meta({ description: 'Quality of service object.' })
                                      .exactOptional(),
                                    audio_device_from_crc: z
                                      .object({
                                        avg_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                          })
                                          .exactOptional(),
                                        bitrate: z
                                          .string()
                                          .meta({
                                            description:
                                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                          })
                                          .exactOptional(),
                                        jitter: z
                                          .string()
                                          .meta({
                                            description:
                                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        latency: z
                                          .string()
                                          .meta({
                                            description:
                                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        max_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'QoS metrics on audio being sent by a participant who joined the meeting via a Cloud Room Connector.',
                                      })
                                      .exactOptional(),
                                    audio_device_to_crc: z
                                      .object({
                                        avg_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                          })
                                          .exactOptional(),
                                        bitrate: z
                                          .string()
                                          .meta({
                                            description:
                                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                          })
                                          .exactOptional(),
                                        jitter: z
                                          .string()
                                          .meta({
                                            description:
                                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        latency: z
                                          .string()
                                          .meta({
                                            description:
                                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        max_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'QoS metrics on audio received by a participant who joined the meeting via a Cloud Room Connector.',
                                      })
                                      .exactOptional(),
                                    audio_input: z
                                      .object({
                                        avg_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                          })
                                          .exactOptional(),
                                        bitrate: z
                                          .string()
                                          .meta({
                                            description:
                                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                          })
                                          .exactOptional(),
                                        jitter: z
                                          .string()
                                          .meta({
                                            description:
                                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        latency: z
                                          .string()
                                          .meta({
                                            description:
                                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        max_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({ description: 'Quality of Service object.' })
                                      .exactOptional(),
                                    audio_output: z
                                      .object({
                                        avg_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                          })
                                          .exactOptional(),
                                        bitrate: z
                                          .string()
                                          .meta({
                                            description:
                                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                          })
                                          .exactOptional(),
                                        jitter: z
                                          .string()
                                          .meta({
                                            description:
                                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        latency: z
                                          .string()
                                          .meta({
                                            description:
                                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        max_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({ description: 'Quality of Service object.' })
                                      .exactOptional(),
                                    cpu_usage: z
                                      .object({
                                        system_max_cpu_usage: z
                                          .string()
                                          .meta({ description: 'System Maximum CPU Usage' })
                                          .exactOptional(),
                                        zoom_avg_cpu_usage: z
                                          .string()
                                          .meta({ description: 'Zoom Average CPU Usage' })
                                          .exactOptional(),
                                        zoom_max_cpu_usage: z
                                          .string()
                                          .meta({ description: 'Zoom Maximum CPU Usage' })
                                          .exactOptional(),
                                        zoom_min_cpu_usage: z
                                          .string()
                                          .meta({ description: 'Zoom Minimum CPU Usage' })
                                          .exactOptional(),
                                      })
                                      .exactOptional(),
                                    date_time: z.iso
                                      .datetime({ offset: true })
                                      .meta({ description: 'Date-time of QOS' })
                                      .exactOptional(),
                                    video_device_from_crc: z
                                      .object({
                                        avg_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                          })
                                          .exactOptional(),
                                        bitrate: z
                                          .string()
                                          .meta({
                                            description:
                                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                          })
                                          .exactOptional(),
                                        jitter: z
                                          .string()
                                          .meta({
                                            description:
                                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        latency: z
                                          .string()
                                          .meta({
                                            description:
                                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        max_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'QoS metrics on video input being sent from a Cloud Room Connector used by the participant to join the meeting.',
                                      })
                                      .exactOptional(),
                                    video_device_to_crc: z
                                      .object({
                                        avg_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                          })
                                          .exactOptional(),
                                        bitrate: z
                                          .string()
                                          .meta({
                                            description:
                                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                          })
                                          .exactOptional(),
                                        jitter: z
                                          .string()
                                          .meta({
                                            description:
                                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        latency: z
                                          .string()
                                          .meta({
                                            description:
                                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        max_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'QoS metrics on video output received by a participant who joined the meeting via a Cloud Room Connector.',
                                      })
                                      .exactOptional(),
                                    video_input: z
                                      .intersection(
                                        z
                                          .object({
                                            avg_loss: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              })
                                              .exactOptional(),
                                            bitrate: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              })
                                              .exactOptional(),
                                            jitter: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              })
                                              .exactOptional(),
                                            latency: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              })
                                              .exactOptional(),
                                            max_loss: z
                                              .string()
                                              .meta({
                                                description:
                                                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              })
                                              .exactOptional(),
                                          })
                                          .meta({ description: 'Quality of Service object.' }),
                                        z.object({
                                          frame_rate: z
                                            .string()
                                            .meta({
                                              description:
                                                'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                            })
                                            .exactOptional(),
                                          resolution: z
                                            .string()
                                            .meta({
                                              description:
                                                'The number of pixels in each dimension that can be displayed by your video camera.',
                                            })
                                            .exactOptional(),
                                        }),
                                      )
                                      .meta({ description: 'Quality of service object.' })
                                      .exactOptional(),
                                    video_output: z
                                      .intersection(
                                        z
                                          .object({
                                            avg_loss: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              })
                                              .exactOptional(),
                                            bitrate: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              })
                                              .exactOptional(),
                                            jitter: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              })
                                              .exactOptional(),
                                            latency: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              })
                                              .exactOptional(),
                                            max_loss: z
                                              .string()
                                              .meta({
                                                description:
                                                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              })
                                              .exactOptional(),
                                          })
                                          .meta({ description: 'Quality of Service object.' }),
                                        z.object({
                                          frame_rate: z
                                            .string()
                                            .meta({
                                              description:
                                                'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                            })
                                            .exactOptional(),
                                          resolution: z
                                            .string()
                                            .meta({
                                              description:
                                                'The number of pixels in each dimension that can be displayed by your video camera.',
                                            })
                                            .exactOptional(),
                                        }),
                                      )
                                      .meta({ description: 'Quality of service object.' })
                                      .exactOptional(),
                                  }),
                                )
                                .meta({ description: 'Quality of service provided to the user.' })
                                .exactOptional(),
                              version: z
                                .string()
                                .meta({ description: "Participant's Zoom Client version." })
                                .exactOptional(),
                            })
                            .meta({ description: 'Participant QOS.' }),
                        )
                        .meta({ description: 'Array of user objects.' })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'Participant QOS list.' }),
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
                              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceed the current page size. The expiration period for this token is 15 minutes.',
                          })
                          .exactOptional(),
                        page_count: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description: 'The number of pages returned for the request made.',
                          })
                          .exactOptional(),
                        page_size: z
                          .int()
                          .max(10)
                          .default(1)
                          .meta({ description: 'The number of items per page.' })
                          .exactOptional(),
                        total_records: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description: 'The number of all records available across pages.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Pagination object.' }),
                    z.object({
                      participants: z
                        .array(
                          z
                            .object({
                              device: z
                                .string()
                                .meta({
                                  description:
                                    'The type of device using which the participant joined the meeting.',
                                })
                                .exactOptional(),
                              domain: z
                                .string()
                                .meta({ description: "Participant's PC domain." })
                                .exactOptional(),
                              harddisk_id: z
                                .string()
                                .meta({ description: "Participant's hard disk ID." })
                                .exactOptional(),
                              ip_address: z
                                .string()
                                .meta({ description: "Participant's IP address." })
                                .exactOptional(),
                              join_time: z.iso
                                .datetime({ offset: true })
                                .meta({
                                  description: 'The time at which participant joined the meeting.',
                                })
                                .exactOptional(),
                              leave_time: z.iso
                                .datetime({ offset: true })
                                .meta({
                                  description: 'The time at which participant left the meeting.',
                                })
                                .exactOptional(),
                              location: z
                                .string()
                                .meta({ description: "Participant's location." })
                                .exactOptional(),
                              mac_addr: z
                                .string()
                                .meta({ description: "Participant's MAC address." })
                                .exactOptional(),
                              pc_name: z
                                .string()
                                .meta({ description: "Participant's PC name." })
                                .exactOptional(),
                              user_id: z
                                .uuid()
                                .meta({ description: 'Participant ID.' })
                                .exactOptional(),
                              user_name: z
                                .string()
                                .meta({ description: 'Participant display name.' })
                                .exactOptional(),
                              user_qos: z
                                .array(
                                  z.object({
                                    as_device_from_crc: z
                                      .object({
                                        avg_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                          })
                                          .exactOptional(),
                                        bitrate: z
                                          .string()
                                          .meta({
                                            description:
                                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                          })
                                          .exactOptional(),
                                        jitter: z
                                          .string()
                                          .meta({
                                            description:
                                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        latency: z
                                          .string()
                                          .meta({
                                            description:
                                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        max_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'QoS metrics on screen shares by a participant who joined the meeting via a Cloud Room Connector.',
                                      })
                                      .exactOptional(),
                                    as_device_to_crc: z
                                      .object({
                                        avg_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                          })
                                          .exactOptional(),
                                        bitrate: z
                                          .string()
                                          .meta({
                                            description:
                                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                          })
                                          .exactOptional(),
                                        jitter: z
                                          .string()
                                          .meta({
                                            description:
                                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        latency: z
                                          .string()
                                          .meta({
                                            description:
                                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        max_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'QoS metrics on screen shares output being received by a participant who joined the meeting via a Cloud Room Connector.',
                                      })
                                      .exactOptional(),
                                    as_input: z
                                      .intersection(
                                        z
                                          .object({
                                            avg_loss: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              })
                                              .exactOptional(),
                                            bitrate: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              })
                                              .exactOptional(),
                                            jitter: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              })
                                              .exactOptional(),
                                            latency: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              })
                                              .exactOptional(),
                                            max_loss: z
                                              .string()
                                              .meta({
                                                description:
                                                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              })
                                              .exactOptional(),
                                          })
                                          .meta({ description: 'Quality of Service object.' }),
                                        z.object({
                                          frame_rate: z
                                            .string()
                                            .meta({
                                              description:
                                                'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                            })
                                            .exactOptional(),
                                          resolution: z
                                            .string()
                                            .meta({
                                              description:
                                                'The number of pixels in each dimension that can be displayed by your video camera.',
                                            })
                                            .exactOptional(),
                                        }),
                                      )
                                      .meta({ description: 'Quality of service object.' })
                                      .exactOptional(),
                                    as_output: z
                                      .intersection(
                                        z
                                          .object({
                                            avg_loss: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              })
                                              .exactOptional(),
                                            bitrate: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              })
                                              .exactOptional(),
                                            jitter: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              })
                                              .exactOptional(),
                                            latency: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              })
                                              .exactOptional(),
                                            max_loss: z
                                              .string()
                                              .meta({
                                                description:
                                                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              })
                                              .exactOptional(),
                                          })
                                          .meta({ description: 'Quality of Service object.' }),
                                        z.object({
                                          frame_rate: z
                                            .string()
                                            .meta({
                                              description:
                                                'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                            })
                                            .exactOptional(),
                                          resolution: z
                                            .string()
                                            .meta({
                                              description:
                                                'The number of pixels in each dimension that can be displayed by your video camera.',
                                            })
                                            .exactOptional(),
                                        }),
                                      )
                                      .meta({ description: 'Quality of service object.' })
                                      .exactOptional(),
                                    audio_device_from_crc: z
                                      .object({
                                        avg_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                          })
                                          .exactOptional(),
                                        bitrate: z
                                          .string()
                                          .meta({
                                            description:
                                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                          })
                                          .exactOptional(),
                                        jitter: z
                                          .string()
                                          .meta({
                                            description:
                                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        latency: z
                                          .string()
                                          .meta({
                                            description:
                                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        max_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'QoS metrics on audio being sent by a participant who joined the meeting via a Cloud Room Connector.',
                                      })
                                      .exactOptional(),
                                    audio_device_to_crc: z
                                      .object({
                                        avg_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                          })
                                          .exactOptional(),
                                        bitrate: z
                                          .string()
                                          .meta({
                                            description:
                                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                          })
                                          .exactOptional(),
                                        jitter: z
                                          .string()
                                          .meta({
                                            description:
                                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        latency: z
                                          .string()
                                          .meta({
                                            description:
                                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        max_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'QoS metrics on audio received by a participant who joined the meeting via a Cloud Room Connector.',
                                      })
                                      .exactOptional(),
                                    audio_input: z
                                      .object({
                                        avg_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                          })
                                          .exactOptional(),
                                        bitrate: z
                                          .string()
                                          .meta({
                                            description:
                                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                          })
                                          .exactOptional(),
                                        jitter: z
                                          .string()
                                          .meta({
                                            description:
                                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        latency: z
                                          .string()
                                          .meta({
                                            description:
                                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        max_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({ description: 'Quality of Service object.' })
                                      .exactOptional(),
                                    audio_output: z
                                      .object({
                                        avg_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                          })
                                          .exactOptional(),
                                        bitrate: z
                                          .string()
                                          .meta({
                                            description:
                                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                          })
                                          .exactOptional(),
                                        jitter: z
                                          .string()
                                          .meta({
                                            description:
                                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        latency: z
                                          .string()
                                          .meta({
                                            description:
                                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        max_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({ description: 'Quality of Service object.' })
                                      .exactOptional(),
                                    cpu_usage: z
                                      .object({
                                        system_max_cpu_usage: z
                                          .string()
                                          .meta({ description: 'System Maximum CPU Usage' })
                                          .exactOptional(),
                                        zoom_avg_cpu_usage: z
                                          .string()
                                          .meta({ description: 'Zoom Average CPU Usage' })
                                          .exactOptional(),
                                        zoom_max_cpu_usage: z
                                          .string()
                                          .meta({ description: 'Zoom Maximum CPU Usage' })
                                          .exactOptional(),
                                        zoom_min_cpu_usage: z
                                          .string()
                                          .meta({ description: 'Zoom Minimum CPU Usage' })
                                          .exactOptional(),
                                      })
                                      .exactOptional(),
                                    date_time: z.iso
                                      .datetime({ offset: true })
                                      .meta({ description: 'Date-time of QOS' })
                                      .exactOptional(),
                                    video_device_from_crc: z
                                      .object({
                                        avg_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                          })
                                          .exactOptional(),
                                        bitrate: z
                                          .string()
                                          .meta({
                                            description:
                                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                          })
                                          .exactOptional(),
                                        jitter: z
                                          .string()
                                          .meta({
                                            description:
                                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        latency: z
                                          .string()
                                          .meta({
                                            description:
                                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        max_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'QoS metrics on video input being sent from a Cloud Room Connector used by the participant to join the meeting.',
                                      })
                                      .exactOptional(),
                                    video_device_to_crc: z
                                      .object({
                                        avg_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                          })
                                          .exactOptional(),
                                        bitrate: z
                                          .string()
                                          .meta({
                                            description:
                                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                          })
                                          .exactOptional(),
                                        jitter: z
                                          .string()
                                          .meta({
                                            description:
                                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        latency: z
                                          .string()
                                          .meta({
                                            description:
                                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        max_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'QoS metrics on video output received by a participant who joined the meeting via a Cloud Room Connector.',
                                      })
                                      .exactOptional(),
                                    video_input: z
                                      .intersection(
                                        z
                                          .object({
                                            avg_loss: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              })
                                              .exactOptional(),
                                            bitrate: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              })
                                              .exactOptional(),
                                            jitter: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              })
                                              .exactOptional(),
                                            latency: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              })
                                              .exactOptional(),
                                            max_loss: z
                                              .string()
                                              .meta({
                                                description:
                                                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              })
                                              .exactOptional(),
                                          })
                                          .meta({ description: 'Quality of Service object.' }),
                                        z.object({
                                          frame_rate: z
                                            .string()
                                            .meta({
                                              description:
                                                'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                            })
                                            .exactOptional(),
                                          resolution: z
                                            .string()
                                            .meta({
                                              description:
                                                'The number of pixels in each dimension that can be displayed by your video camera.',
                                            })
                                            .exactOptional(),
                                        }),
                                      )
                                      .meta({ description: 'Quality of service object.' })
                                      .exactOptional(),
                                    video_output: z
                                      .intersection(
                                        z
                                          .object({
                                            avg_loss: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              })
                                              .exactOptional(),
                                            bitrate: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              })
                                              .exactOptional(),
                                            jitter: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              })
                                              .exactOptional(),
                                            latency: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              })
                                              .exactOptional(),
                                            max_loss: z
                                              .string()
                                              .meta({
                                                description:
                                                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              })
                                              .exactOptional(),
                                          })
                                          .meta({ description: 'Quality of Service object.' }),
                                        z.object({
                                          frame_rate: z
                                            .string()
                                            .meta({
                                              description:
                                                'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                            })
                                            .exactOptional(),
                                          resolution: z
                                            .string()
                                            .meta({
                                              description:
                                                'The number of pixels in each dimension that can be displayed by your video camera.',
                                            })
                                            .exactOptional(),
                                        }),
                                      )
                                      .meta({ description: 'Quality of service object.' })
                                      .exactOptional(),
                                  }),
                                )
                                .meta({ description: 'Quality of service provided to the user.' })
                                .exactOptional(),
                              version: z
                                .string()
                                .meta({ description: "Participant's Zoom Client version." })
                                .exactOptional(),
                            })
                            .meta({ description: 'Participant QOS.' }),
                        )
                        .meta({ description: 'Array of user objects.' })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'Participant QOS list.' }),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200`<br>\nMeeting participants returned.<br>\nOnly available for paid accounts that have enabled the dashboard feature.',
        },
        '300': {
          description:
            '**Error Code:** `300`<br>\nCan not access webinar info, {meetingId}.<br>\nThe next page token is either invalid or expired.',
        },
        '404': {
          description:
            "**HTTP Status Code:** `404`<br>\n**Error Code:** `3001`<br>\nThis meeting's detail info is not available.<br>\nThe Meeting ID is not valid or the meeting has not ended yet.\n",
        },
      },
      security: [{ OAuth: [] }],
      summary: 'List meeting participants QoS',
      tags: ['Dashboards'],
    }),
    validator('param', z.object({ meetingId: z.string() })),
    validator(
      'query',
      z.object({
        type: z.enum(['past', 'pastOne', 'live']).default('live').exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(10),
          )
          .default(1)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/meetings/:meetingId/participants/satisfaction',
    describeRoute({
      description:
        'When a meeting ends, each attendee will be prompted to share their meeting experience by clicking either thumbs up or thumbs down. Use this API to retrieve the feedback submitted for a specific meeting. Note that this API only works for meetings scheduled after December 20, 2020.\n\n**Prerequisites:**\n* [Feedback to Zoom](https://support.zoom.us/hc/en-us/articles/115005838023) setting must be enabled by the participant prior to the meeting.\n* The user making the API request must be enrolled in a Business or a higher plan.\n\n<br> **Scope:** `dashboard_meetings:read:admiin`\n\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>',
      operationId: 'participantFeedback',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    next_page_token: '',
                    page_size: 1,
                    participants: [
                      {
                        date_time: '2021-02-21T18:48:06.423Z',
                        email: 'RB6iBb@aWlMmuZFPVjptyOCzNgpi.mx',
                        quality: 'GOOD',
                        user_id: 'aegr46312rum',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                z.object({
                  next_page_token: z
                    .string()
                    .meta({
                      description:
                        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                    })
                    .exactOptional(),
                  page_size: z
                    .int()
                    .meta({
                      description: 'The number of records returned within a single API call.',
                    })
                    .exactOptional(),
                  participants: z
                    .array(
                      z.object({
                        date_time: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description: 'Date and time at which the feedback was submitted.',
                          })
                          .exactOptional(),
                        email: z
                          .email()
                          .meta({ description: 'Email address of the participant.' })
                          .exactOptional(),
                        quality: z
                          .enum(['GOOD', 'NOT GOOD'])
                          .meta({
                            description:
                              'Feedback submitted by the participant. \n\n* `GOOD`: Thumbs up.\n* `NOT GOOD`: Thumbs down.',
                          })
                          .exactOptional(),
                        user_id: z
                          .string()
                          .meta({ description: 'User ID of the participant.' })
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
                  next_page_token: z
                    .string()
                    .meta({
                      description:
                        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                    })
                    .exactOptional(),
                  page_size: z
                    .int()
                    .meta({
                      description: 'The number of records returned within a single API call.',
                    })
                    .exactOptional(),
                  participants: z
                    .array(
                      z.object({
                        date_time: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description: 'Date and time at which the feedback was submitted.',
                          })
                          .exactOptional(),
                        email: z
                          .email()
                          .meta({ description: 'Email address of the participant.' })
                          .exactOptional(),
                        quality: z
                          .enum(['GOOD', 'NOT GOOD'])
                          .meta({
                            description:
                              'Feedback submitted by the participant. \n\n* `GOOD`: Thumbs up.\n* `NOT GOOD`: Thumbs down.',
                          })
                          .exactOptional(),
                        user_id: z
                          .string()
                          .meta({ description: 'User ID of the participant.' })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\n\n',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\n**Error Code:** `200`<br>\nOnly available for paid accounts that have dashboard feature enabled.\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\n**Error Code:** `3001`<br>\nMeeting ID is invalid or not end.',
        },
      },
      summary: 'Get post meeting feedback',
      tags: ['Dashboards'],
    }),
    validator('param', z.object({ meetingId: z.string() })),
    validator(
      'query',
      z.object({
        type: z.enum(['past', 'pastOne', 'live']).default('live').exactOptional(),
        next_page_token: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(30)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/meetings/:meetingId/participants/sharing',
    describeRoute({
      description:
        'Retrieve the sharing and recording details of participants from live or past meetings.<br>\n**Scopes:** `dashboard_meetings:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:** <br>\n* Business or a higher plan.',
      operationId: 'dashboardMeetingParticipantShare',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    next_page_token: 'string',
                    page_count: 'integer',
                    page_size: 'integer',
                    participants: [
                      {
                        details: [{ content: 'string', end_time: 'string', start_time: 'string' }],
                        id: 'string',
                        user_id: 'string',
                        user_name: 'string',
                      },
                    ],
                    total_records: 'integer',
                  },
                },
              },
              schema: resolver(
                z.intersection(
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
                        .meta({ description: 'The number of pages returned for the request made.' })
                        .exactOptional(),
                      page_size: z
                        .int()
                        .max(300)
                        .default(30)
                        .meta({
                          description: 'The number of records returned within a single API call.',
                        })
                        .exactOptional(),
                      total_records: z
                        .int()
                        .meta({ description: 'The number of all records available across pages.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Pagination object.' }),
                  z.object({
                    participants: z
                      .array(
                        z.object({
                          details: z
                            .array(
                              z.object({
                                content: z
                                  .string()
                                  .meta({ description: 'Type of content shared.' })
                                  .exactOptional(),
                                end_time: z
                                  .string()
                                  .meta({ description: 'End time of sharing.' })
                                  .exactOptional(),
                                start_time: z
                                  .string()
                                  .meta({ description: 'Start time of sharing.' })
                                  .exactOptional(),
                              }),
                            )
                            .meta({ description: 'Array of sharing and recording details.' })
                            .exactOptional(),
                          id: z
                            .string()
                            .meta({
                              description:
                                'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
                            })
                            .exactOptional(),
                          user_id: z
                            .string()
                            .meta({
                              description:
                                'Participant ID. This is a unique ID assigned to the participant joining a meeting and is valid for that meeting only.',
                            })
                            .exactOptional(),
                          user_name: z
                            .string()
                            .meta({ description: 'Participant display name.' })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: 'Array of participants.' })
                      .exactOptional(),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.intersection(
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
                        .meta({ description: 'The number of pages returned for the request made.' })
                        .exactOptional(),
                      page_size: z
                        .int()
                        .max(300)
                        .default(30)
                        .meta({
                          description: 'The number of records returned within a single API call.',
                        })
                        .exactOptional(),
                      total_records: z
                        .int()
                        .meta({ description: 'The number of all records available across pages.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Pagination object.' }),
                  z.object({
                    participants: z
                      .array(
                        z.object({
                          details: z
                            .array(
                              z.object({
                                content: z
                                  .string()
                                  .meta({ description: 'Type of content shared.' })
                                  .exactOptional(),
                                end_time: z
                                  .string()
                                  .meta({ description: 'End time of sharing.' })
                                  .exactOptional(),
                                start_time: z
                                  .string()
                                  .meta({ description: 'Start time of sharing.' })
                                  .exactOptional(),
                              }),
                            )
                            .meta({ description: 'Array of sharing and recording details.' })
                            .exactOptional(),
                          id: z
                            .string()
                            .meta({
                              description:
                                'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
                            })
                            .exactOptional(),
                          user_id: z
                            .string()
                            .meta({
                              description:
                                'Participant ID. This is a unique ID assigned to the participant joining a meeting and is valid for that meeting only.',
                            })
                            .exactOptional(),
                          user_name: z
                            .string()
                            .meta({ description: 'Participant display name.' })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: 'Array of participants.' })
                      .exactOptional(),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nMeeting participants returned.',
        },
        '300': {
          description: '**Error Code:** `300`<br>\nCan not access webinar info, {meetingId}.',
        },
        '404': {
          description:
            "**HTTP Status Code:** `404`<br>\n**Error Code:** `3001`<br>\nThis meeting's detail info is not available or ID is not valid.",
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get sharing/recording details',
      tags: ['Dashboards'],
    }),
    validator('param', z.object({ meetingId: z.string() })),
    validator(
      'query',
      z.object({
        type: z.enum(['past', 'pastOne', 'live']).default('live').exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(30)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/meetings/:meetingId/participants/:participantId/qos',
    describeRoute({
      description:
        'Retrieve the quality of service for participants from live or past meetings. This data indicates the connection quality for sending/receiving video, audio, and shared content. If nothing is being sent or received at that time, no information will be shown in the fields. <br><br>\n**Scopes:** `dashboard_meetings:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`',
      operationId: 'dashboardMeetingParticipantQOS',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    device: 'string',
                    domain: 'string',
                    harddisk_id: 'string',
                    ip_address: 'string',
                    join_time: 'string [date-time]',
                    leave_time: 'string [date-time]',
                    location: 'string',
                    mac_addr: 'string',
                    pc_name: 'string',
                    user_id: 'string [uuid]',
                    user_name: 'string',
                    user_qos: [
                      {
                        as_input: {
                          avg_loss: 'string',
                          bitrate: 'string',
                          frame_rate: 'string',
                          jitter: 'string',
                          latency: 'string',
                          max_loss: 'string',
                          resolution: 'string',
                        },
                        as_output: {
                          avg_loss: 'string',
                          bitrate: 'string',
                          frame_rate: 'string',
                          jitter: 'string',
                          latency: 'string',
                          max_loss: 'string',
                          resolution: 'string',
                        },
                        audio_input: {
                          avg_loss: 'string',
                          bitrate: 'string',
                          jitter: 'string',
                          latency: 'string',
                          max_loss: 'string',
                        },
                        audio_output: {
                          avg_loss: 'string',
                          bitrate: 'string',
                          jitter: 'string',
                          latency: 'string',
                          max_loss: 'string',
                        },
                        cpu_usage: {
                          system_max_cpu_usage: 'string',
                          zoom_avg_cpu_usage: 'string',
                          zoom_max_cpu_usage: 'string',
                          zoom_min_cpu_usage: 'string',
                        },
                        date_time: 'string [date-time]',
                        video_input: {
                          avg_loss: 'string',
                          bitrate: 'string',
                          frame_rate: 'string',
                          jitter: 'string',
                          latency: 'string',
                          max_loss: 'string',
                          resolution: 'string',
                        },
                        video_output: {
                          avg_loss: 'string',
                          bitrate: 'string',
                          frame_rate: 'string',
                          jitter: 'string',
                          latency: 'string',
                          max_loss: 'string',
                          resolution: 'string',
                        },
                      },
                    ],
                    version: 'string',
                  },
                },
              },
              schema: resolver(
                z
                  .object({
                    device: z
                      .string()
                      .meta({
                        description:
                          'The type of device using which the participant joined the meeting.',
                      })
                      .exactOptional(),
                    domain: z
                      .string()
                      .meta({ description: "Participant's PC domain." })
                      .exactOptional(),
                    harddisk_id: z
                      .string()
                      .meta({ description: "Participant's hard disk ID." })
                      .exactOptional(),
                    ip_address: z
                      .string()
                      .meta({ description: "Participant's IP address." })
                      .exactOptional(),
                    join_time: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'The time at which participant joined the meeting.' })
                      .exactOptional(),
                    leave_time: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'The time at which participant left the meeting.' })
                      .exactOptional(),
                    location: z
                      .string()
                      .meta({ description: "Participant's location." })
                      .exactOptional(),
                    mac_addr: z
                      .string()
                      .meta({ description: "Participant's MAC address." })
                      .exactOptional(),
                    pc_name: z
                      .string()
                      .meta({ description: "Participant's PC name." })
                      .exactOptional(),
                    user_id: z.uuid().meta({ description: 'Participant ID.' }).exactOptional(),
                    user_name: z
                      .string()
                      .meta({ description: 'Participant display name.' })
                      .exactOptional(),
                    user_qos: z
                      .array(
                        z.object({
                          as_device_from_crc: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'QoS metrics on screen shares by a participant who joined the meeting via a Cloud Room Connector.',
                            })
                            .exactOptional(),
                          as_device_to_crc: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'QoS metrics on screen shares output being received by a participant who joined the meeting via a Cloud Room Connector.',
                            })
                            .exactOptional(),
                          as_input: z
                            .intersection(
                              z
                                .object({
                                  avg_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    })
                                    .exactOptional(),
                                  bitrate: z
                                    .string()
                                    .meta({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    })
                                    .exactOptional(),
                                  jitter: z
                                    .string()
                                    .meta({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  latency: z
                                    .string()
                                    .meta({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  max_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Quality of Service object.' }),
                              z.object({
                                frame_rate: z
                                  .string()
                                  .meta({
                                    description:
                                      'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                  })
                                  .exactOptional(),
                                resolution: z
                                  .string()
                                  .meta({
                                    description:
                                      'The number of pixels in each dimension that can be displayed by your video camera.',
                                  })
                                  .exactOptional(),
                              }),
                            )
                            .meta({ description: 'Quality of service object.' })
                            .exactOptional(),
                          as_output: z
                            .intersection(
                              z
                                .object({
                                  avg_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    })
                                    .exactOptional(),
                                  bitrate: z
                                    .string()
                                    .meta({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    })
                                    .exactOptional(),
                                  jitter: z
                                    .string()
                                    .meta({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  latency: z
                                    .string()
                                    .meta({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  max_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Quality of Service object.' }),
                              z.object({
                                frame_rate: z
                                  .string()
                                  .meta({
                                    description:
                                      'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                  })
                                  .exactOptional(),
                                resolution: z
                                  .string()
                                  .meta({
                                    description:
                                      'The number of pixels in each dimension that can be displayed by your video camera.',
                                  })
                                  .exactOptional(),
                              }),
                            )
                            .meta({ description: 'Quality of service object.' })
                            .exactOptional(),
                          audio_device_from_crc: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'QoS metrics on audio being sent by a participant who joined the meeting via a Cloud Room Connector.',
                            })
                            .exactOptional(),
                          audio_device_to_crc: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'QoS metrics on audio received by a participant who joined the meeting via a Cloud Room Connector.',
                            })
                            .exactOptional(),
                          audio_input: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'Quality of Service object.' })
                            .exactOptional(),
                          audio_output: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'Quality of Service object.' })
                            .exactOptional(),
                          cpu_usage: z
                            .object({
                              system_max_cpu_usage: z
                                .string()
                                .meta({ description: 'System Maximum CPU Usage' })
                                .exactOptional(),
                              zoom_avg_cpu_usage: z
                                .string()
                                .meta({ description: 'Zoom Average CPU Usage' })
                                .exactOptional(),
                              zoom_max_cpu_usage: z
                                .string()
                                .meta({ description: 'Zoom Maximum CPU Usage' })
                                .exactOptional(),
                              zoom_min_cpu_usage: z
                                .string()
                                .meta({ description: 'Zoom Minimum CPU Usage' })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          date_time: z.iso
                            .datetime({ offset: true })
                            .meta({ description: 'Date-time of QOS' })
                            .exactOptional(),
                          video_device_from_crc: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'QoS metrics on video input being sent from a Cloud Room Connector used by the participant to join the meeting.',
                            })
                            .exactOptional(),
                          video_device_to_crc: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'QoS metrics on video output received by a participant who joined the meeting via a Cloud Room Connector.',
                            })
                            .exactOptional(),
                          video_input: z
                            .intersection(
                              z
                                .object({
                                  avg_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    })
                                    .exactOptional(),
                                  bitrate: z
                                    .string()
                                    .meta({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    })
                                    .exactOptional(),
                                  jitter: z
                                    .string()
                                    .meta({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  latency: z
                                    .string()
                                    .meta({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  max_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Quality of Service object.' }),
                              z.object({
                                frame_rate: z
                                  .string()
                                  .meta({
                                    description:
                                      'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                  })
                                  .exactOptional(),
                                resolution: z
                                  .string()
                                  .meta({
                                    description:
                                      'The number of pixels in each dimension that can be displayed by your video camera.',
                                  })
                                  .exactOptional(),
                              }),
                            )
                            .meta({ description: 'Quality of service object.' })
                            .exactOptional(),
                          video_output: z
                            .intersection(
                              z
                                .object({
                                  avg_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    })
                                    .exactOptional(),
                                  bitrate: z
                                    .string()
                                    .meta({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    })
                                    .exactOptional(),
                                  jitter: z
                                    .string()
                                    .meta({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  latency: z
                                    .string()
                                    .meta({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  max_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Quality of Service object.' }),
                              z.object({
                                frame_rate: z
                                  .string()
                                  .meta({
                                    description:
                                      'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                  })
                                  .exactOptional(),
                                resolution: z
                                  .string()
                                  .meta({
                                    description:
                                      'The number of pixels in each dimension that can be displayed by your video camera.',
                                  })
                                  .exactOptional(),
                              }),
                            )
                            .meta({ description: 'Quality of service object.' })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: 'Quality of service provided to the user.' })
                      .exactOptional(),
                    version: z
                      .string()
                      .meta({ description: "Participant's Zoom Client version." })
                      .exactOptional(),
                  })
                  .meta({ description: 'Participant QOS.' }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z
                  .object({
                    device: z
                      .string()
                      .meta({
                        description:
                          'The type of device using which the participant joined the meeting.',
                      })
                      .exactOptional(),
                    domain: z
                      .string()
                      .meta({ description: "Participant's PC domain." })
                      .exactOptional(),
                    harddisk_id: z
                      .string()
                      .meta({ description: "Participant's hard disk ID." })
                      .exactOptional(),
                    ip_address: z
                      .string()
                      .meta({ description: "Participant's IP address." })
                      .exactOptional(),
                    join_time: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'The time at which participant joined the meeting.' })
                      .exactOptional(),
                    leave_time: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'The time at which participant left the meeting.' })
                      .exactOptional(),
                    location: z
                      .string()
                      .meta({ description: "Participant's location." })
                      .exactOptional(),
                    mac_addr: z
                      .string()
                      .meta({ description: "Participant's MAC address." })
                      .exactOptional(),
                    pc_name: z
                      .string()
                      .meta({ description: "Participant's PC name." })
                      .exactOptional(),
                    user_id: z.uuid().meta({ description: 'Participant ID.' }).exactOptional(),
                    user_name: z
                      .string()
                      .meta({ description: 'Participant display name.' })
                      .exactOptional(),
                    user_qos: z
                      .array(
                        z.object({
                          as_device_from_crc: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'QoS metrics on screen shares by a participant who joined the meeting via a Cloud Room Connector.',
                            })
                            .exactOptional(),
                          as_device_to_crc: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'QoS metrics on screen shares output being received by a participant who joined the meeting via a Cloud Room Connector.',
                            })
                            .exactOptional(),
                          as_input: z
                            .intersection(
                              z
                                .object({
                                  avg_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    })
                                    .exactOptional(),
                                  bitrate: z
                                    .string()
                                    .meta({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    })
                                    .exactOptional(),
                                  jitter: z
                                    .string()
                                    .meta({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  latency: z
                                    .string()
                                    .meta({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  max_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Quality of Service object.' }),
                              z.object({
                                frame_rate: z
                                  .string()
                                  .meta({
                                    description:
                                      'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                  })
                                  .exactOptional(),
                                resolution: z
                                  .string()
                                  .meta({
                                    description:
                                      'The number of pixels in each dimension that can be displayed by your video camera.',
                                  })
                                  .exactOptional(),
                              }),
                            )
                            .meta({ description: 'Quality of service object.' })
                            .exactOptional(),
                          as_output: z
                            .intersection(
                              z
                                .object({
                                  avg_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    })
                                    .exactOptional(),
                                  bitrate: z
                                    .string()
                                    .meta({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    })
                                    .exactOptional(),
                                  jitter: z
                                    .string()
                                    .meta({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  latency: z
                                    .string()
                                    .meta({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  max_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Quality of Service object.' }),
                              z.object({
                                frame_rate: z
                                  .string()
                                  .meta({
                                    description:
                                      'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                  })
                                  .exactOptional(),
                                resolution: z
                                  .string()
                                  .meta({
                                    description:
                                      'The number of pixels in each dimension that can be displayed by your video camera.',
                                  })
                                  .exactOptional(),
                              }),
                            )
                            .meta({ description: 'Quality of service object.' })
                            .exactOptional(),
                          audio_device_from_crc: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'QoS metrics on audio being sent by a participant who joined the meeting via a Cloud Room Connector.',
                            })
                            .exactOptional(),
                          audio_device_to_crc: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'QoS metrics on audio received by a participant who joined the meeting via a Cloud Room Connector.',
                            })
                            .exactOptional(),
                          audio_input: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'Quality of Service object.' })
                            .exactOptional(),
                          audio_output: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'Quality of Service object.' })
                            .exactOptional(),
                          cpu_usage: z
                            .object({
                              system_max_cpu_usage: z
                                .string()
                                .meta({ description: 'System Maximum CPU Usage' })
                                .exactOptional(),
                              zoom_avg_cpu_usage: z
                                .string()
                                .meta({ description: 'Zoom Average CPU Usage' })
                                .exactOptional(),
                              zoom_max_cpu_usage: z
                                .string()
                                .meta({ description: 'Zoom Maximum CPU Usage' })
                                .exactOptional(),
                              zoom_min_cpu_usage: z
                                .string()
                                .meta({ description: 'Zoom Minimum CPU Usage' })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          date_time: z.iso
                            .datetime({ offset: true })
                            .meta({ description: 'Date-time of QOS' })
                            .exactOptional(),
                          video_device_from_crc: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'QoS metrics on video input being sent from a Cloud Room Connector used by the participant to join the meeting.',
                            })
                            .exactOptional(),
                          video_device_to_crc: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'QoS metrics on video output received by a participant who joined the meeting via a Cloud Room Connector.',
                            })
                            .exactOptional(),
                          video_input: z
                            .intersection(
                              z
                                .object({
                                  avg_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    })
                                    .exactOptional(),
                                  bitrate: z
                                    .string()
                                    .meta({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    })
                                    .exactOptional(),
                                  jitter: z
                                    .string()
                                    .meta({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  latency: z
                                    .string()
                                    .meta({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  max_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Quality of Service object.' }),
                              z.object({
                                frame_rate: z
                                  .string()
                                  .meta({
                                    description:
                                      'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                  })
                                  .exactOptional(),
                                resolution: z
                                  .string()
                                  .meta({
                                    description:
                                      'The number of pixels in each dimension that can be displayed by your video camera.',
                                  })
                                  .exactOptional(),
                              }),
                            )
                            .meta({ description: 'Quality of service object.' })
                            .exactOptional(),
                          video_output: z
                            .intersection(
                              z
                                .object({
                                  avg_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    })
                                    .exactOptional(),
                                  bitrate: z
                                    .string()
                                    .meta({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    })
                                    .exactOptional(),
                                  jitter: z
                                    .string()
                                    .meta({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  latency: z
                                    .string()
                                    .meta({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  max_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Quality of Service object.' }),
                              z.object({
                                frame_rate: z
                                  .string()
                                  .meta({
                                    description:
                                      'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                  })
                                  .exactOptional(),
                                resolution: z
                                  .string()
                                  .meta({
                                    description:
                                      'The number of pixels in each dimension that can be displayed by your video camera.',
                                  })
                                  .exactOptional(),
                              }),
                            )
                            .meta({ description: 'Quality of service object.' })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: 'Quality of service provided to the user.' })
                      .exactOptional(),
                    version: z
                      .string()
                      .meta({ description: "Participant's Zoom Client version." })
                      .exactOptional(),
                  })
                  .meta({ description: 'Participant QOS.' }),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200`<br>\nMeeting participant QOS returned.<br>\nOnly available for paid account that have enabled the dashboard feature.',
        },
        '300': {
          description: '**Error Code:** `300`<br>\nCan not access webinar info, {meetingId}.',
        },
        '404': {
          description:
            "**HTTP Status Code:** `404`<br>\n**Error Code:** `3001`<br>\nThis meeting's detail info is not available.<br>\nThis meeting has not ended yet or the Meeting ID is invalid.",
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get meeting participant QoS',
      tags: ['Dashboards'],
    }),
    validator('param', z.object({ meetingId: z.string(), participantId: z.string() })),
    validator(
      'query',
      z.object({ type: z.enum(['past', 'pastOne', 'live']).default('live').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/webinars',
    describeRoute({
      description:
        'List all the live or past webinars from a specified period of time. <br><br>\n**Scopes:** `dashboard_webinars:read:admin`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Resource-intensive`<br>\n**Prerequisites:**<br>\n* Business, Education or API Plan with Webinar add-on.\n\n\n',
      operationId: 'dashboardWebinars',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    from: 'string [date]',
                    next_page_token: 'string',
                    page_count: 'integer',
                    page_size: 'integer',
                    to: 'string [date]',
                    total_records: 'integer',
                    webinars: [
                      {
                        duration: 'string',
                        email: 'string',
                        end_time: 'string [date-time]',
                        has_3rd_party_audio: 'boolean',
                        has_pstn: 'boolean',
                        has_recording: 'boolean',
                        has_screen_share: 'boolean',
                        has_sip: 'boolean',
                        has_video: 'boolean',
                        has_voip: 'boolean',
                        host: 'string',
                        id: 'integer',
                        participants: 'integer',
                        start_time: 'string [date-time]',
                        topic: 'string',
                        user_type: 'string',
                        uuid: 'string [uuid]',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                z.intersection(
                  z.intersection(
                    z.object({
                      from: z.iso
                        .date()
                        .meta({ description: "Start date for this report in 'yyyy-mm-dd' format." })
                        .exactOptional(),
                      to: z.iso
                        .date()
                        .meta({ description: "End date for this report in 'yyyy-mm-dd' format." })
                        .exactOptional(),
                    }),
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
                        page_size: z
                          .int()
                          .max(300)
                          .default(30)
                          .meta({
                            description: 'The number of records returned within a single API call.',
                          })
                          .exactOptional(),
                        total_records: z
                          .int()
                          .meta({
                            description: 'The number of all records available across pages.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Pagination object.' }),
                  ),
                  z.object({
                    webinars: z
                      .array(
                        z
                          .object({
                            custom_keys: z
                              .array(
                                z.object({
                                  key: z
                                    .string()
                                    .max(64)
                                    .meta({
                                      description: 'Custom key associated with the Webinar.',
                                    })
                                    .exactOptional(),
                                  value: z
                                    .string()
                                    .max(256)
                                    .meta({
                                      description:
                                        'Value of the custom key associated with the Webinar.',
                                    })
                                    .exactOptional(),
                                }),
                              )
                              .max(10)
                              .meta({
                                description: 'Custom keys and values assigned to the Webinar.',
                              })
                              .exactOptional(),
                            dept: z
                              .string()
                              .meta({ description: 'Department of the host.' })
                              .exactOptional(),
                            duration: z
                              .string()
                              .meta({
                                description:
                                  'Webinar duration, formatted as hh:mm:ss, for example: `10:00` for ten minutes.',
                              })
                              .exactOptional(),
                            email: z.string().meta({ description: 'User email.' }).exactOptional(),
                            end_time: z.iso
                              .datetime({ offset: true })
                              .meta({ description: 'Webinar end time.' })
                              .exactOptional(),
                            has_3rd_party_audio: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates whether or not TSP was used for the Webinar.',
                              })
                              .exactOptional(),
                            has_pstn: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates whether or not PSTN was used for the Webinar.',
                              })
                              .exactOptional(),
                            has_recording: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates whether or not recording was used for the Webinar.',
                              })
                              .exactOptional(),
                            has_screen_share: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates whether or not screen sharing was used for the Webinar.',
                              })
                              .exactOptional(),
                            has_sip: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates whether or not SIP was used for the Webinar.',
                              })
                              .exactOptional(),
                            has_video: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates whether or not video was used for the Webinar.',
                              })
                              .exactOptional(),
                            has_voip: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates whether or not VoIP was used for the Webinar.',
                              })
                              .exactOptional(),
                            host: z
                              .string()
                              .meta({ description: 'User display name.' })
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
                            participants: z
                              .int()
                              .meta({ description: 'Webinar participant count.' })
                              .exactOptional(),
                            start_time: z.iso
                              .datetime({ offset: true })
                              .meta({ description: 'Webinar start time.' })
                              .exactOptional(),
                            topic: z
                              .string()
                              .meta({ description: 'Webinar topic.' })
                              .exactOptional(),
                            user_type: z
                              .string()
                              .meta({ description: 'User type.' })
                              .exactOptional(),
                            uuid: z.uuid().meta({ description: 'Webinar UUID.' }).exactOptional(),
                          })
                          .meta({ description: 'Webinar metric details.' }),
                      )
                      .meta({ description: 'Array of webinar objects.' })
                      .exactOptional(),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    z.object({
                      from: z.iso
                        .date()
                        .meta({ description: "Start date for this report in 'yyyy-mm-dd' format." })
                        .exactOptional(),
                      to: z.iso
                        .date()
                        .meta({ description: "End date for this report in 'yyyy-mm-dd' format." })
                        .exactOptional(),
                    }),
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
                        page_size: z
                          .int()
                          .max(300)
                          .default(30)
                          .meta({
                            description: 'The number of records returned within a single API call.',
                          })
                          .exactOptional(),
                        total_records: z
                          .int()
                          .meta({
                            description: 'The number of all records available across pages.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Pagination object.' }),
                  ),
                  z.object({
                    webinars: z
                      .array(
                        z
                          .object({
                            custom_keys: z
                              .array(
                                z.object({
                                  key: z
                                    .string()
                                    .max(64)
                                    .meta({
                                      description: 'Custom key associated with the Webinar.',
                                    })
                                    .exactOptional(),
                                  value: z
                                    .string()
                                    .max(256)
                                    .meta({
                                      description:
                                        'Value of the custom key associated with the Webinar.',
                                    })
                                    .exactOptional(),
                                }),
                              )
                              .max(10)
                              .meta({
                                description: 'Custom keys and values assigned to the Webinar.',
                              })
                              .exactOptional(),
                            dept: z
                              .string()
                              .meta({ description: 'Department of the host.' })
                              .exactOptional(),
                            duration: z
                              .string()
                              .meta({
                                description:
                                  'Webinar duration, formatted as hh:mm:ss, for example: `10:00` for ten minutes.',
                              })
                              .exactOptional(),
                            email: z.string().meta({ description: 'User email.' }).exactOptional(),
                            end_time: z.iso
                              .datetime({ offset: true })
                              .meta({ description: 'Webinar end time.' })
                              .exactOptional(),
                            has_3rd_party_audio: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates whether or not TSP was used for the Webinar.',
                              })
                              .exactOptional(),
                            has_pstn: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates whether or not PSTN was used for the Webinar.',
                              })
                              .exactOptional(),
                            has_recording: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates whether or not recording was used for the Webinar.',
                              })
                              .exactOptional(),
                            has_screen_share: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates whether or not screen sharing was used for the Webinar.',
                              })
                              .exactOptional(),
                            has_sip: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates whether or not SIP was used for the Webinar.',
                              })
                              .exactOptional(),
                            has_video: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates whether or not video was used for the Webinar.',
                              })
                              .exactOptional(),
                            has_voip: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates whether or not VoIP was used for the Webinar.',
                              })
                              .exactOptional(),
                            host: z
                              .string()
                              .meta({ description: 'User display name.' })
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
                            participants: z
                              .int()
                              .meta({ description: 'Webinar participant count.' })
                              .exactOptional(),
                            start_time: z.iso
                              .datetime({ offset: true })
                              .meta({ description: 'Webinar start time.' })
                              .exactOptional(),
                            topic: z
                              .string()
                              .meta({ description: 'Webinar topic.' })
                              .exactOptional(),
                            user_type: z
                              .string()
                              .meta({ description: 'User type.' })
                              .exactOptional(),
                            uuid: z.uuid().meta({ description: 'Webinar UUID.' }).exactOptional(),
                          })
                          .meta({ description: 'Webinar metric details.' }),
                      )
                      .meta({ description: 'Array of webinar objects.' })
                      .exactOptional(),
                  }),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200`<br>\nMeetings returned.<br>\nOnly available for paid accounts that have enabled the Dashboard feature.',
        },
        '300': {
          description: '**Error Code:** `200`<br>\nThe next page token is invalid or has expired.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'List webinars',
      tags: ['Dashboards'],
    }),
    validator(
      'query',
      z.object({
        type: z.enum(['past', 'live']).default('live').exactOptional(),
        from: z.iso.date(),
        to: z.iso.date(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(30)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/webinars/:webinarId',
    describeRoute({
      description:
        'Retrieve details from live or past webinars.<br><br>\n**Scopes:** `dashboard_webinars:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:**<br>\n* Business, Education or API Plan with Webinar add-on.\n\n',
      operationId: 'dashboardWebinarDetail',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "uuid": "CJaaaaaaaEV6A==",\n    "id": 00001,\n    "topic": "MyTestWebinar",\n    "host": "Henry Chao",\n    "email": "hc@sdfdfdsfdfsdf.com",\n    "user_type": "Pro|Webinar1000",\n    "start_time": "2019-07-16T17:14:39Z",\n    "end_time": "2019-07-16T17:26:20Z",\n    "duration": 12,\n    "participants": 1,\n    "has_pstn": false,\n    "has_voip": false,\n    "has_3rd_party_audio": false,\n    "has_video": false,\n    "has_screen_share": false,\n    "has_recording": false,\n    "has_sip": false\n}',
                },
              },
              schema: resolver(
                z
                  .object({
                    custom_keys: z
                      .array(
                        z.object({
                          key: z
                            .string()
                            .max(64)
                            .meta({ description: 'Custom key associated with the Webinar.' })
                            .exactOptional(),
                          value: z
                            .string()
                            .max(256)
                            .meta({
                              description: 'Value of the custom key associated with the Webinar.',
                            })
                            .exactOptional(),
                        }),
                      )
                      .max(10)
                      .meta({ description: 'Custom keys and values assigned to the Webinar.' })
                      .exactOptional(),
                    dept: z
                      .string()
                      .meta({ description: 'Department of the host.' })
                      .exactOptional(),
                    duration: z
                      .string()
                      .meta({
                        description:
                          'Webinar duration, formatted as hh:mm:ss, for example: `10:00` for ten minutes.',
                      })
                      .exactOptional(),
                    email: z.string().meta({ description: 'User email.' }).exactOptional(),
                    end_time: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'Webinar end time.' })
                      .exactOptional(),
                    has_3rd_party_audio: z
                      .boolean()
                      .meta({
                        description: 'Indicates whether or not TSP was used for the Webinar.',
                      })
                      .exactOptional(),
                    has_pstn: z
                      .boolean()
                      .meta({
                        description: 'Indicates whether or not PSTN was used for the Webinar.',
                      })
                      .exactOptional(),
                    has_recording: z
                      .boolean()
                      .meta({
                        description: 'Indicates whether or not recording was used for the Webinar.',
                      })
                      .exactOptional(),
                    has_screen_share: z
                      .boolean()
                      .meta({
                        description:
                          'Indicates whether or not screen sharing was used for the Webinar.',
                      })
                      .exactOptional(),
                    has_sip: z
                      .boolean()
                      .meta({
                        description: 'Indicates whether or not SIP was used for the Webinar.',
                      })
                      .exactOptional(),
                    has_video: z
                      .boolean()
                      .meta({
                        description: 'Indicates whether or not video was used for the Webinar.',
                      })
                      .exactOptional(),
                    has_voip: z
                      .boolean()
                      .meta({
                        description: 'Indicates whether or not VoIP was used for the Webinar.',
                      })
                      .exactOptional(),
                    host: z.string().meta({ description: 'User display name.' }).exactOptional(),
                    id: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({
                        description:
                          'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
                      })
                      .exactOptional(),
                    participants: z
                      .int()
                      .meta({ description: 'Webinar participant count.' })
                      .exactOptional(),
                    start_time: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'Webinar start time.' })
                      .exactOptional(),
                    topic: z.string().meta({ description: 'Webinar topic.' }).exactOptional(),
                    user_type: z.string().meta({ description: 'User type.' }).exactOptional(),
                    uuid: z.uuid().meta({ description: 'Webinar UUID.' }).exactOptional(),
                  })
                  .meta({ description: 'Webinar metric details.' }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z
                  .object({
                    custom_keys: z
                      .array(
                        z.object({
                          key: z
                            .string()
                            .max(64)
                            .meta({ description: 'Custom key associated with the Webinar.' })
                            .exactOptional(),
                          value: z
                            .string()
                            .max(256)
                            .meta({
                              description: 'Value of the custom key associated with the Webinar.',
                            })
                            .exactOptional(),
                        }),
                      )
                      .max(10)
                      .meta({ description: 'Custom keys and values assigned to the Webinar.' })
                      .exactOptional(),
                    dept: z
                      .string()
                      .meta({ description: 'Department of the host.' })
                      .exactOptional(),
                    duration: z
                      .string()
                      .meta({
                        description:
                          'Webinar duration, formatted as hh:mm:ss, for example: `10:00` for ten minutes.',
                      })
                      .exactOptional(),
                    email: z.string().meta({ description: 'User email.' }).exactOptional(),
                    end_time: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'Webinar end time.' })
                      .exactOptional(),
                    has_3rd_party_audio: z
                      .boolean()
                      .meta({
                        description: 'Indicates whether or not TSP was used for the Webinar.',
                      })
                      .exactOptional(),
                    has_pstn: z
                      .boolean()
                      .meta({
                        description: 'Indicates whether or not PSTN was used for the Webinar.',
                      })
                      .exactOptional(),
                    has_recording: z
                      .boolean()
                      .meta({
                        description: 'Indicates whether or not recording was used for the Webinar.',
                      })
                      .exactOptional(),
                    has_screen_share: z
                      .boolean()
                      .meta({
                        description:
                          'Indicates whether or not screen sharing was used for the Webinar.',
                      })
                      .exactOptional(),
                    has_sip: z
                      .boolean()
                      .meta({
                        description: 'Indicates whether or not SIP was used for the Webinar.',
                      })
                      .exactOptional(),
                    has_video: z
                      .boolean()
                      .meta({
                        description: 'Indicates whether or not video was used for the Webinar.',
                      })
                      .exactOptional(),
                    has_voip: z
                      .boolean()
                      .meta({
                        description: 'Indicates whether or not VoIP was used for the Webinar.',
                      })
                      .exactOptional(),
                    host: z.string().meta({ description: 'User display name.' }).exactOptional(),
                    id: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({
                        description:
                          'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
                      })
                      .exactOptional(),
                    participants: z
                      .int()
                      .meta({ description: 'Webinar participant count.' })
                      .exactOptional(),
                    start_time: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'Webinar start time.' })
                      .exactOptional(),
                    topic: z.string().meta({ description: 'Webinar topic.' }).exactOptional(),
                    user_type: z.string().meta({ description: 'User type.' }).exactOptional(),
                    uuid: z.uuid().meta({ description: 'Webinar UUID.' }).exactOptional(),
                  })
                  .meta({ description: 'Webinar metric details.' }),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200`<br>\nWebinar details returned.<br>\nOnly available for paid accounts that have enabled the Dashboard feature.',
        },
        '300': {
          description: '**Error Code:** `200`<br>\nCan not access webinar info, {webinarId}.',
        },
        '404': {
          description:
            "**HTTP Status Code:** `404`<br>\n**Error Code:** `3001`<br>\nThe webinar has not ended yet or the Webinar ID is not valid.<br>\nThis webinar's detail is not available.",
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get webinar details',
      tags: ['Dashboards'],
    }),
    validator('param', z.object({ webinarId: z.string() })),
    validator(
      'query',
      z.object({ type: z.enum(['past', 'live']).default('live').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/webinars/:webinarId/participants',
    describeRoute({
      description:
        'Retrieve details on participants from live or past webinars.<br><br>\n**Scopes:** `dashboard_webinars:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:**<br>\n* Business, Education or API Plan with Webinar add-on.\n\n',
      operationId: 'dashboardWebinarParticipants',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    next_page_token: 'string',
                    page_count: 'integer',
                    page_size: 'integer',
                    participants: [
                      {
                        connection_type: 'string',
                        data_center: 'string',
                        device: 'string',
                        domain: 'string',
                        harddisk_id: 'string',
                        id: 'string [uuid]',
                        ip_address: 'string',
                        join_time: 'string [date-time]',
                        leave_reason: 'string',
                        leave_time: 'string [date-time]',
                        location: 'string',
                        mac_addr: 'string',
                        microphone: 'string',
                        network_type: 'string',
                        pc_name: 'string',
                        recording: 'boolean',
                        share_application: 'boolean',
                        share_desktop: 'boolean',
                        share_whiteboard: 'boolean',
                        speaker: 'string',
                        user_id: 'string',
                        user_name: 'string',
                        version: 'string',
                      },
                    ],
                    total_records: 'integer',
                  },
                },
              },
              schema: resolver(
                z.intersection(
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
                        .meta({ description: 'The number of pages returned for the request made.' })
                        .exactOptional(),
                      page_size: z
                        .int()
                        .max(300)
                        .default(30)
                        .meta({
                          description: 'The number of records returned within a single API call.',
                        })
                        .exactOptional(),
                      total_records: z
                        .int()
                        .meta({ description: 'The number of all records available across pages.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Pagination object.' }),
                  z.object({
                    participants: z
                      .array(
                        z.object({
                          audio_quality: z
                            .enum([' ', 'good', 'fair', 'poor', 'bad'])
                            .meta({ description: 'Audio quality of the participant.' })
                            .exactOptional(),
                          connection_type: z
                            .string()
                            .meta({ description: 'Participant connection type.' })
                            .exactOptional(),
                          customer_key: z
                            .string()
                            .max(15)
                            .meta({
                              description:
                                'Another identifier for the participant. Can be a number or characters, maximum length of 15 characters. ',
                            })
                            .exactOptional(),
                          data_center: z
                            .string()
                            .meta({ description: 'Participant data center.' })
                            .exactOptional(),
                          device: z
                            .string()
                            .meta({
                              description:
                                '\n\nThe type of device using which the participant joined the webinar. The possible values for this field are:\n* `Phone`: Participant joined via PSTN.\n* `H.323/SIP`: Participant joined via an H.323 or SIP device.\n* `Windows`: Participant joined via VoIP using a Windows device.\n* `Mac`: Participant joined via VoIP using a Mac device.\n* `iOS`: Participant joined via VoIP using an iOS device.\n* `Android`: Participant joined via VoIP using an Android device.',
                            })
                            .exactOptional(),
                          domain: z
                            .string()
                            .meta({ description: 'Participant domain.' })
                            .exactOptional(),
                          email: z
                            .string()
                            .meta({ description: 'Email address of the participant.' })
                            .exactOptional(),
                          harddisk_id: z
                            .string()
                            .meta({ description: 'Participant hard disk ID.' })
                            .exactOptional(),
                          id: z
                            .uuid()
                            .meta({
                              description:
                                'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
                            })
                            .exactOptional(),
                          ip_address: z
                            .string()
                            .meta({ description: 'Participant IP address.' })
                            .exactOptional(),
                          join_time: z.iso
                            .datetime({ offset: true })
                            .meta({ description: 'Participant join time.' })
                            .exactOptional(),
                          leave_reason: z
                            .string()
                            .meta({
                              description:
                                'Possible reasons for why a participant left the Webinar.\n',
                            })
                            .exactOptional(),
                          leave_time: z.iso
                            .datetime({ offset: true })
                            .meta({ description: 'Participant leave time.' })
                            .exactOptional(),
                          location: z
                            .string()
                            .meta({ description: 'Participant location.' })
                            .exactOptional(),
                          mac_addr: z
                            .string()
                            .meta({ description: 'Participant MAC address.' })
                            .exactOptional(),
                          microphone: z
                            .string()
                            .meta({ description: 'Participant microphone.' })
                            .exactOptional(),
                          network_type: z
                            .string()
                            .meta({ description: 'Participant network type.' })
                            .exactOptional(),
                          pc_name: z
                            .string()
                            .meta({ description: 'Participant PC name.' })
                            .exactOptional(),
                          recording: z
                            .boolean()
                            .meta({ description: 'Participant record?' })
                            .exactOptional(),
                          registrant_id: z
                            .string()
                            .meta({
                              description:
                                'Unique identifier of the registrant. This field is only returned if you entered "registrant_id" as the value of `include_fields` query parameter.',
                            })
                            .exactOptional(),
                          screen_share_quality: z
                            .enum([' ', 'good', 'fair', 'poor', 'bad'])
                            .meta({ description: 'Screen share quality of the participant.' })
                            .exactOptional(),
                          share_application: z
                            .boolean()
                            .meta({ description: 'Did the participant share an application?' })
                            .exactOptional(),
                          share_desktop: z
                            .boolean()
                            .meta({ description: 'Did the participant share their desktop?' })
                            .exactOptional(),
                          share_whiteboard: z
                            .boolean()
                            .meta({ description: 'Did the participant share their whiteboard?' })
                            .exactOptional(),
                          speaker: z
                            .string()
                            .meta({ description: 'Participant speaker.' })
                            .exactOptional(),
                          user_id: z
                            .string()
                            .meta({
                              description:
                                'Participant ID. This is a unique ID assigned to the participant joining a meeting and is valid for that meeting only.',
                            })
                            .exactOptional(),
                          user_name: z
                            .string()
                            .meta({ description: 'Participant display name.' })
                            .exactOptional(),
                          version: z
                            .string()
                            .meta({ description: 'Participant version.' })
                            .exactOptional(),
                          video_quality: z
                            .enum([' ', 'good', 'fair', 'poor', 'bad'])
                            .meta({ description: 'Video quality of the participant.' })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: 'Array of user objects.' })
                      .exactOptional(),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.intersection(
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
                        .meta({ description: 'The number of pages returned for the request made.' })
                        .exactOptional(),
                      page_size: z
                        .int()
                        .max(300)
                        .default(30)
                        .meta({
                          description: 'The number of records returned within a single API call.',
                        })
                        .exactOptional(),
                      total_records: z
                        .int()
                        .meta({ description: 'The number of all records available across pages.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Pagination object.' }),
                  z.object({
                    participants: z
                      .array(
                        z.object({
                          audio_quality: z
                            .enum([' ', 'good', 'fair', 'poor', 'bad'])
                            .meta({ description: 'Audio quality of the participant.' })
                            .exactOptional(),
                          connection_type: z
                            .string()
                            .meta({ description: 'Participant connection type.' })
                            .exactOptional(),
                          customer_key: z
                            .string()
                            .max(15)
                            .meta({
                              description:
                                'Another identifier for the participant. Can be a number or characters, maximum length of 15 characters. ',
                            })
                            .exactOptional(),
                          data_center: z
                            .string()
                            .meta({ description: 'Participant data center.' })
                            .exactOptional(),
                          device: z
                            .string()
                            .meta({
                              description:
                                '\n\nThe type of device using which the participant joined the webinar. The possible values for this field are:\n* `Phone`: Participant joined via PSTN.\n* `H.323/SIP`: Participant joined via an H.323 or SIP device.\n* `Windows`: Participant joined via VoIP using a Windows device.\n* `Mac`: Participant joined via VoIP using a Mac device.\n* `iOS`: Participant joined via VoIP using an iOS device.\n* `Android`: Participant joined via VoIP using an Android device.',
                            })
                            .exactOptional(),
                          domain: z
                            .string()
                            .meta({ description: 'Participant domain.' })
                            .exactOptional(),
                          email: z
                            .string()
                            .meta({ description: 'Email address of the participant.' })
                            .exactOptional(),
                          harddisk_id: z
                            .string()
                            .meta({ description: 'Participant hard disk ID.' })
                            .exactOptional(),
                          id: z
                            .uuid()
                            .meta({
                              description:
                                'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
                            })
                            .exactOptional(),
                          ip_address: z
                            .string()
                            .meta({ description: 'Participant IP address.' })
                            .exactOptional(),
                          join_time: z.iso
                            .datetime({ offset: true })
                            .meta({ description: 'Participant join time.' })
                            .exactOptional(),
                          leave_reason: z
                            .string()
                            .meta({
                              description:
                                'Possible reasons for why a participant left the Webinar.\n',
                            })
                            .exactOptional(),
                          leave_time: z.iso
                            .datetime({ offset: true })
                            .meta({ description: 'Participant leave time.' })
                            .exactOptional(),
                          location: z
                            .string()
                            .meta({ description: 'Participant location.' })
                            .exactOptional(),
                          mac_addr: z
                            .string()
                            .meta({ description: 'Participant MAC address.' })
                            .exactOptional(),
                          microphone: z
                            .string()
                            .meta({ description: 'Participant microphone.' })
                            .exactOptional(),
                          network_type: z
                            .string()
                            .meta({ description: 'Participant network type.' })
                            .exactOptional(),
                          pc_name: z
                            .string()
                            .meta({ description: 'Participant PC name.' })
                            .exactOptional(),
                          recording: z
                            .boolean()
                            .meta({ description: 'Participant record?' })
                            .exactOptional(),
                          registrant_id: z
                            .string()
                            .meta({
                              description:
                                'Unique identifier of the registrant. This field is only returned if you entered "registrant_id" as the value of `include_fields` query parameter.',
                            })
                            .exactOptional(),
                          screen_share_quality: z
                            .enum([' ', 'good', 'fair', 'poor', 'bad'])
                            .meta({ description: 'Screen share quality of the participant.' })
                            .exactOptional(),
                          share_application: z
                            .boolean()
                            .meta({ description: 'Did the participant share an application?' })
                            .exactOptional(),
                          share_desktop: z
                            .boolean()
                            .meta({ description: 'Did the participant share their desktop?' })
                            .exactOptional(),
                          share_whiteboard: z
                            .boolean()
                            .meta({ description: 'Did the participant share their whiteboard?' })
                            .exactOptional(),
                          speaker: z
                            .string()
                            .meta({ description: 'Participant speaker.' })
                            .exactOptional(),
                          user_id: z
                            .string()
                            .meta({
                              description:
                                'Participant ID. This is a unique ID assigned to the participant joining a meeting and is valid for that meeting only.',
                            })
                            .exactOptional(),
                          user_name: z
                            .string()
                            .meta({ description: 'Participant display name.' })
                            .exactOptional(),
                          version: z
                            .string()
                            .meta({ description: 'Participant version.' })
                            .exactOptional(),
                          video_quality: z
                            .enum([' ', 'good', 'fair', 'poor', 'bad'])
                            .meta({ description: 'Video quality of the participant.' })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: 'Array of user objects.' })
                      .exactOptional(),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nWebinar participants returned.',
        },
        '300': {
          description: '**Error Code:** `300`<br>\nCan not access webinar info, {webinarId}.',
        },
        '404': {
          description:
            "**HTTP Status Code:** `404`<br>\n**Error Code:** `3001`<br>\nThis webinar's detail info is not available or ID is not valid.",
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get webinar participants',
      tags: ['Dashboards'],
    }),
    validator('param', z.object({ webinarId: z.string() })),
    validator(
      'query',
      z.object({
        type: z.enum(['past', 'live']).default('live').exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(30)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
        include_fields: z.literal('registrant_id').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/webinars/:webinarId/participants/qos',
    describeRoute({
      description:
        'Retrieve a list of participants from live or past webinars and the quality of service they received.<br>This data indicates the connection quality for sending/receiving video, audio, and shared content. If nothing is being sent or received at that time, no information will be shown in the fields.<br>\n**Scopes:** `dashboard_webinars:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:**\n* Business, Education or API Plan with Webinar add-on.\n\n',
      operationId: 'dashboardWebinarParticipantsQOS',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    next_page_token: 'string',
                    page_count: 'integer [int64]',
                    page_size: 'integer',
                    participants: [
                      {
                        device: 'string',
                        domain: 'string',
                        harddisk_id: 'string',
                        ip_address: 'string',
                        join_time: 'string [date-time]',
                        leave_time: 'string [date-time]',
                        location: 'string',
                        mac_addr: 'string',
                        pc_name: 'string',
                        user_id: 'string [uuid]',
                        user_name: 'string',
                        user_qos: [
                          {
                            as_input: {
                              avg_loss: 'string',
                              bitrate: 'string',
                              frame_rate: 'string',
                              jitter: 'string',
                              latency: 'string',
                              max_loss: 'string',
                              resolution: 'string',
                            },
                            as_output: {
                              avg_loss: 'string',
                              bitrate: 'string',
                              frame_rate: 'string',
                              jitter: 'string',
                              latency: 'string',
                              max_loss: 'string',
                              resolution: 'string',
                            },
                            audio_input: {
                              avg_loss: 'string',
                              bitrate: 'string',
                              jitter: 'string',
                              latency: 'string',
                              max_loss: 'string',
                            },
                            audio_output: {
                              avg_loss: 'string',
                              bitrate: 'string',
                              jitter: 'string',
                              latency: 'string',
                              max_loss: 'string',
                            },
                            cpu_usage: {
                              system_max_cpu_usage: 'string',
                              zoom_avg_cpu_usage: 'string',
                              zoom_max_cpu_usage: 'string',
                              zoom_min_cpu_usage: 'string',
                            },
                            date_time: 'string [date-time]',
                            video_input: {
                              avg_loss: 'string',
                              bitrate: 'string',
                              frame_rate: 'string',
                              jitter: 'string',
                              latency: 'string',
                              max_loss: 'string',
                              resolution: 'string',
                            },
                            video_output: {
                              avg_loss: 'string',
                              bitrate: 'string',
                              frame_rate: 'string',
                              jitter: 'string',
                              latency: 'string',
                              max_loss: 'string',
                              resolution: 'string',
                            },
                          },
                        ],
                        version: 'string',
                      },
                    ],
                    total_records: 'integer [int64]',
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
                              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceed the current page size. The expiration period for this token is 15 minutes.',
                          })
                          .exactOptional(),
                        page_count: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description: 'The number of pages returned for the request made.',
                          })
                          .exactOptional(),
                        page_size: z
                          .int()
                          .max(10)
                          .default(1)
                          .meta({ description: 'The number of items per page.' })
                          .exactOptional(),
                        total_records: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description: 'The number of all records available across pages.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Pagination object.' }),
                    z.object({
                      participants: z
                        .array(
                          z
                            .object({
                              device: z
                                .string()
                                .meta({
                                  description:
                                    'The type of device using which the participant joined the meeting.',
                                })
                                .exactOptional(),
                              domain: z
                                .string()
                                .meta({ description: "Participant's PC domain." })
                                .exactOptional(),
                              harddisk_id: z
                                .string()
                                .meta({ description: "Participant's hard disk ID." })
                                .exactOptional(),
                              ip_address: z
                                .string()
                                .meta({ description: "Participant's IP address." })
                                .exactOptional(),
                              join_time: z.iso
                                .datetime({ offset: true })
                                .meta({
                                  description: 'The time at which participant joined the meeting.',
                                })
                                .exactOptional(),
                              leave_time: z.iso
                                .datetime({ offset: true })
                                .meta({
                                  description: 'The time at which participant left the meeting.',
                                })
                                .exactOptional(),
                              location: z
                                .string()
                                .meta({ description: "Participant's location." })
                                .exactOptional(),
                              mac_addr: z
                                .string()
                                .meta({ description: "Participant's MAC address." })
                                .exactOptional(),
                              pc_name: z
                                .string()
                                .meta({ description: "Participant's PC name." })
                                .exactOptional(),
                              user_id: z
                                .uuid()
                                .meta({ description: 'Participant ID.' })
                                .exactOptional(),
                              user_name: z
                                .string()
                                .meta({ description: 'Participant display name.' })
                                .exactOptional(),
                              user_qos: z
                                .array(
                                  z.object({
                                    as_device_from_crc: z
                                      .object({
                                        avg_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                          })
                                          .exactOptional(),
                                        bitrate: z
                                          .string()
                                          .meta({
                                            description:
                                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                          })
                                          .exactOptional(),
                                        jitter: z
                                          .string()
                                          .meta({
                                            description:
                                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        latency: z
                                          .string()
                                          .meta({
                                            description:
                                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        max_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'QoS metrics on screen shares by a participant who joined the meeting via a Cloud Room Connector.',
                                      })
                                      .exactOptional(),
                                    as_device_to_crc: z
                                      .object({
                                        avg_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                          })
                                          .exactOptional(),
                                        bitrate: z
                                          .string()
                                          .meta({
                                            description:
                                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                          })
                                          .exactOptional(),
                                        jitter: z
                                          .string()
                                          .meta({
                                            description:
                                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        latency: z
                                          .string()
                                          .meta({
                                            description:
                                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        max_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'QoS metrics on screen shares output being received by a participant who joined the meeting via a Cloud Room Connector.',
                                      })
                                      .exactOptional(),
                                    as_input: z
                                      .intersection(
                                        z
                                          .object({
                                            avg_loss: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              })
                                              .exactOptional(),
                                            bitrate: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              })
                                              .exactOptional(),
                                            jitter: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              })
                                              .exactOptional(),
                                            latency: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              })
                                              .exactOptional(),
                                            max_loss: z
                                              .string()
                                              .meta({
                                                description:
                                                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              })
                                              .exactOptional(),
                                          })
                                          .meta({ description: 'Quality of Service object.' }),
                                        z.object({
                                          frame_rate: z
                                            .string()
                                            .meta({
                                              description:
                                                'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                            })
                                            .exactOptional(),
                                          resolution: z
                                            .string()
                                            .meta({
                                              description:
                                                'The number of pixels in each dimension that can be displayed by your video camera.',
                                            })
                                            .exactOptional(),
                                        }),
                                      )
                                      .meta({ description: 'Quality of service object.' })
                                      .exactOptional(),
                                    as_output: z
                                      .intersection(
                                        z
                                          .object({
                                            avg_loss: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              })
                                              .exactOptional(),
                                            bitrate: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              })
                                              .exactOptional(),
                                            jitter: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              })
                                              .exactOptional(),
                                            latency: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              })
                                              .exactOptional(),
                                            max_loss: z
                                              .string()
                                              .meta({
                                                description:
                                                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              })
                                              .exactOptional(),
                                          })
                                          .meta({ description: 'Quality of Service object.' }),
                                        z.object({
                                          frame_rate: z
                                            .string()
                                            .meta({
                                              description:
                                                'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                            })
                                            .exactOptional(),
                                          resolution: z
                                            .string()
                                            .meta({
                                              description:
                                                'The number of pixels in each dimension that can be displayed by your video camera.',
                                            })
                                            .exactOptional(),
                                        }),
                                      )
                                      .meta({ description: 'Quality of service object.' })
                                      .exactOptional(),
                                    audio_device_from_crc: z
                                      .object({
                                        avg_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                          })
                                          .exactOptional(),
                                        bitrate: z
                                          .string()
                                          .meta({
                                            description:
                                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                          })
                                          .exactOptional(),
                                        jitter: z
                                          .string()
                                          .meta({
                                            description:
                                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        latency: z
                                          .string()
                                          .meta({
                                            description:
                                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        max_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'QoS metrics on audio being sent by a participant who joined the meeting via a Cloud Room Connector.',
                                      })
                                      .exactOptional(),
                                    audio_device_to_crc: z
                                      .object({
                                        avg_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                          })
                                          .exactOptional(),
                                        bitrate: z
                                          .string()
                                          .meta({
                                            description:
                                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                          })
                                          .exactOptional(),
                                        jitter: z
                                          .string()
                                          .meta({
                                            description:
                                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        latency: z
                                          .string()
                                          .meta({
                                            description:
                                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        max_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'QoS metrics on audio received by a participant who joined the meeting via a Cloud Room Connector.',
                                      })
                                      .exactOptional(),
                                    audio_input: z
                                      .object({
                                        avg_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                          })
                                          .exactOptional(),
                                        bitrate: z
                                          .string()
                                          .meta({
                                            description:
                                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                          })
                                          .exactOptional(),
                                        jitter: z
                                          .string()
                                          .meta({
                                            description:
                                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        latency: z
                                          .string()
                                          .meta({
                                            description:
                                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        max_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({ description: 'Quality of Service object.' })
                                      .exactOptional(),
                                    audio_output: z
                                      .object({
                                        avg_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                          })
                                          .exactOptional(),
                                        bitrate: z
                                          .string()
                                          .meta({
                                            description:
                                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                          })
                                          .exactOptional(),
                                        jitter: z
                                          .string()
                                          .meta({
                                            description:
                                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        latency: z
                                          .string()
                                          .meta({
                                            description:
                                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        max_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({ description: 'Quality of Service object.' })
                                      .exactOptional(),
                                    cpu_usage: z
                                      .object({
                                        system_max_cpu_usage: z
                                          .string()
                                          .meta({ description: 'System Maximum CPU Usage' })
                                          .exactOptional(),
                                        zoom_avg_cpu_usage: z
                                          .string()
                                          .meta({ description: 'Zoom Average CPU Usage' })
                                          .exactOptional(),
                                        zoom_max_cpu_usage: z
                                          .string()
                                          .meta({ description: 'Zoom Maximum CPU Usage' })
                                          .exactOptional(),
                                        zoom_min_cpu_usage: z
                                          .string()
                                          .meta({ description: 'Zoom Minimum CPU Usage' })
                                          .exactOptional(),
                                      })
                                      .exactOptional(),
                                    date_time: z.iso
                                      .datetime({ offset: true })
                                      .meta({ description: 'Date-time of QOS' })
                                      .exactOptional(),
                                    video_device_from_crc: z
                                      .object({
                                        avg_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                          })
                                          .exactOptional(),
                                        bitrate: z
                                          .string()
                                          .meta({
                                            description:
                                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                          })
                                          .exactOptional(),
                                        jitter: z
                                          .string()
                                          .meta({
                                            description:
                                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        latency: z
                                          .string()
                                          .meta({
                                            description:
                                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        max_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'QoS metrics on video input being sent from a Cloud Room Connector used by the participant to join the meeting.',
                                      })
                                      .exactOptional(),
                                    video_device_to_crc: z
                                      .object({
                                        avg_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                          })
                                          .exactOptional(),
                                        bitrate: z
                                          .string()
                                          .meta({
                                            description:
                                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                          })
                                          .exactOptional(),
                                        jitter: z
                                          .string()
                                          .meta({
                                            description:
                                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        latency: z
                                          .string()
                                          .meta({
                                            description:
                                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        max_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'QoS metrics on video output received by a participant who joined the meeting via a Cloud Room Connector.',
                                      })
                                      .exactOptional(),
                                    video_input: z
                                      .intersection(
                                        z
                                          .object({
                                            avg_loss: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              })
                                              .exactOptional(),
                                            bitrate: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              })
                                              .exactOptional(),
                                            jitter: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              })
                                              .exactOptional(),
                                            latency: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              })
                                              .exactOptional(),
                                            max_loss: z
                                              .string()
                                              .meta({
                                                description:
                                                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              })
                                              .exactOptional(),
                                          })
                                          .meta({ description: 'Quality of Service object.' }),
                                        z.object({
                                          frame_rate: z
                                            .string()
                                            .meta({
                                              description:
                                                'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                            })
                                            .exactOptional(),
                                          resolution: z
                                            .string()
                                            .meta({
                                              description:
                                                'The number of pixels in each dimension that can be displayed by your video camera.',
                                            })
                                            .exactOptional(),
                                        }),
                                      )
                                      .meta({ description: 'Quality of service object.' })
                                      .exactOptional(),
                                    video_output: z
                                      .intersection(
                                        z
                                          .object({
                                            avg_loss: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              })
                                              .exactOptional(),
                                            bitrate: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              })
                                              .exactOptional(),
                                            jitter: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              })
                                              .exactOptional(),
                                            latency: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              })
                                              .exactOptional(),
                                            max_loss: z
                                              .string()
                                              .meta({
                                                description:
                                                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              })
                                              .exactOptional(),
                                          })
                                          .meta({ description: 'Quality of Service object.' }),
                                        z.object({
                                          frame_rate: z
                                            .string()
                                            .meta({
                                              description:
                                                'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                            })
                                            .exactOptional(),
                                          resolution: z
                                            .string()
                                            .meta({
                                              description:
                                                'The number of pixels in each dimension that can be displayed by your video camera.',
                                            })
                                            .exactOptional(),
                                        }),
                                      )
                                      .meta({ description: 'Quality of service object.' })
                                      .exactOptional(),
                                  }),
                                )
                                .meta({ description: 'Quality of service provided to the user.' })
                                .exactOptional(),
                              version: z
                                .string()
                                .meta({ description: "Participant's Zoom Client version." })
                                .exactOptional(),
                            })
                            .meta({ description: 'Participant QOS.' }),
                        )
                        .meta({ description: 'Array of user objects.' })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'Participant QOS list.' }),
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
                              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceed the current page size. The expiration period for this token is 15 minutes.',
                          })
                          .exactOptional(),
                        page_count: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description: 'The number of pages returned for the request made.',
                          })
                          .exactOptional(),
                        page_size: z
                          .int()
                          .max(10)
                          .default(1)
                          .meta({ description: 'The number of items per page.' })
                          .exactOptional(),
                        total_records: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description: 'The number of all records available across pages.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Pagination object.' }),
                    z.object({
                      participants: z
                        .array(
                          z
                            .object({
                              device: z
                                .string()
                                .meta({
                                  description:
                                    'The type of device using which the participant joined the meeting.',
                                })
                                .exactOptional(),
                              domain: z
                                .string()
                                .meta({ description: "Participant's PC domain." })
                                .exactOptional(),
                              harddisk_id: z
                                .string()
                                .meta({ description: "Participant's hard disk ID." })
                                .exactOptional(),
                              ip_address: z
                                .string()
                                .meta({ description: "Participant's IP address." })
                                .exactOptional(),
                              join_time: z.iso
                                .datetime({ offset: true })
                                .meta({
                                  description: 'The time at which participant joined the meeting.',
                                })
                                .exactOptional(),
                              leave_time: z.iso
                                .datetime({ offset: true })
                                .meta({
                                  description: 'The time at which participant left the meeting.',
                                })
                                .exactOptional(),
                              location: z
                                .string()
                                .meta({ description: "Participant's location." })
                                .exactOptional(),
                              mac_addr: z
                                .string()
                                .meta({ description: "Participant's MAC address." })
                                .exactOptional(),
                              pc_name: z
                                .string()
                                .meta({ description: "Participant's PC name." })
                                .exactOptional(),
                              user_id: z
                                .uuid()
                                .meta({ description: 'Participant ID.' })
                                .exactOptional(),
                              user_name: z
                                .string()
                                .meta({ description: 'Participant display name.' })
                                .exactOptional(),
                              user_qos: z
                                .array(
                                  z.object({
                                    as_device_from_crc: z
                                      .object({
                                        avg_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                          })
                                          .exactOptional(),
                                        bitrate: z
                                          .string()
                                          .meta({
                                            description:
                                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                          })
                                          .exactOptional(),
                                        jitter: z
                                          .string()
                                          .meta({
                                            description:
                                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        latency: z
                                          .string()
                                          .meta({
                                            description:
                                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        max_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'QoS metrics on screen shares by a participant who joined the meeting via a Cloud Room Connector.',
                                      })
                                      .exactOptional(),
                                    as_device_to_crc: z
                                      .object({
                                        avg_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                          })
                                          .exactOptional(),
                                        bitrate: z
                                          .string()
                                          .meta({
                                            description:
                                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                          })
                                          .exactOptional(),
                                        jitter: z
                                          .string()
                                          .meta({
                                            description:
                                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        latency: z
                                          .string()
                                          .meta({
                                            description:
                                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        max_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'QoS metrics on screen shares output being received by a participant who joined the meeting via a Cloud Room Connector.',
                                      })
                                      .exactOptional(),
                                    as_input: z
                                      .intersection(
                                        z
                                          .object({
                                            avg_loss: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              })
                                              .exactOptional(),
                                            bitrate: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              })
                                              .exactOptional(),
                                            jitter: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              })
                                              .exactOptional(),
                                            latency: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              })
                                              .exactOptional(),
                                            max_loss: z
                                              .string()
                                              .meta({
                                                description:
                                                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              })
                                              .exactOptional(),
                                          })
                                          .meta({ description: 'Quality of Service object.' }),
                                        z.object({
                                          frame_rate: z
                                            .string()
                                            .meta({
                                              description:
                                                'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                            })
                                            .exactOptional(),
                                          resolution: z
                                            .string()
                                            .meta({
                                              description:
                                                'The number of pixels in each dimension that can be displayed by your video camera.',
                                            })
                                            .exactOptional(),
                                        }),
                                      )
                                      .meta({ description: 'Quality of service object.' })
                                      .exactOptional(),
                                    as_output: z
                                      .intersection(
                                        z
                                          .object({
                                            avg_loss: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              })
                                              .exactOptional(),
                                            bitrate: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              })
                                              .exactOptional(),
                                            jitter: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              })
                                              .exactOptional(),
                                            latency: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              })
                                              .exactOptional(),
                                            max_loss: z
                                              .string()
                                              .meta({
                                                description:
                                                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              })
                                              .exactOptional(),
                                          })
                                          .meta({ description: 'Quality of Service object.' }),
                                        z.object({
                                          frame_rate: z
                                            .string()
                                            .meta({
                                              description:
                                                'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                            })
                                            .exactOptional(),
                                          resolution: z
                                            .string()
                                            .meta({
                                              description:
                                                'The number of pixels in each dimension that can be displayed by your video camera.',
                                            })
                                            .exactOptional(),
                                        }),
                                      )
                                      .meta({ description: 'Quality of service object.' })
                                      .exactOptional(),
                                    audio_device_from_crc: z
                                      .object({
                                        avg_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                          })
                                          .exactOptional(),
                                        bitrate: z
                                          .string()
                                          .meta({
                                            description:
                                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                          })
                                          .exactOptional(),
                                        jitter: z
                                          .string()
                                          .meta({
                                            description:
                                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        latency: z
                                          .string()
                                          .meta({
                                            description:
                                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        max_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'QoS metrics on audio being sent by a participant who joined the meeting via a Cloud Room Connector.',
                                      })
                                      .exactOptional(),
                                    audio_device_to_crc: z
                                      .object({
                                        avg_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                          })
                                          .exactOptional(),
                                        bitrate: z
                                          .string()
                                          .meta({
                                            description:
                                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                          })
                                          .exactOptional(),
                                        jitter: z
                                          .string()
                                          .meta({
                                            description:
                                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        latency: z
                                          .string()
                                          .meta({
                                            description:
                                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        max_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'QoS metrics on audio received by a participant who joined the meeting via a Cloud Room Connector.',
                                      })
                                      .exactOptional(),
                                    audio_input: z
                                      .object({
                                        avg_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                          })
                                          .exactOptional(),
                                        bitrate: z
                                          .string()
                                          .meta({
                                            description:
                                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                          })
                                          .exactOptional(),
                                        jitter: z
                                          .string()
                                          .meta({
                                            description:
                                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        latency: z
                                          .string()
                                          .meta({
                                            description:
                                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        max_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({ description: 'Quality of Service object.' })
                                      .exactOptional(),
                                    audio_output: z
                                      .object({
                                        avg_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                          })
                                          .exactOptional(),
                                        bitrate: z
                                          .string()
                                          .meta({
                                            description:
                                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                          })
                                          .exactOptional(),
                                        jitter: z
                                          .string()
                                          .meta({
                                            description:
                                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        latency: z
                                          .string()
                                          .meta({
                                            description:
                                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        max_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({ description: 'Quality of Service object.' })
                                      .exactOptional(),
                                    cpu_usage: z
                                      .object({
                                        system_max_cpu_usage: z
                                          .string()
                                          .meta({ description: 'System Maximum CPU Usage' })
                                          .exactOptional(),
                                        zoom_avg_cpu_usage: z
                                          .string()
                                          .meta({ description: 'Zoom Average CPU Usage' })
                                          .exactOptional(),
                                        zoom_max_cpu_usage: z
                                          .string()
                                          .meta({ description: 'Zoom Maximum CPU Usage' })
                                          .exactOptional(),
                                        zoom_min_cpu_usage: z
                                          .string()
                                          .meta({ description: 'Zoom Minimum CPU Usage' })
                                          .exactOptional(),
                                      })
                                      .exactOptional(),
                                    date_time: z.iso
                                      .datetime({ offset: true })
                                      .meta({ description: 'Date-time of QOS' })
                                      .exactOptional(),
                                    video_device_from_crc: z
                                      .object({
                                        avg_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                          })
                                          .exactOptional(),
                                        bitrate: z
                                          .string()
                                          .meta({
                                            description:
                                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                          })
                                          .exactOptional(),
                                        jitter: z
                                          .string()
                                          .meta({
                                            description:
                                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        latency: z
                                          .string()
                                          .meta({
                                            description:
                                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        max_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'QoS metrics on video input being sent from a Cloud Room Connector used by the participant to join the meeting.',
                                      })
                                      .exactOptional(),
                                    video_device_to_crc: z
                                      .object({
                                        avg_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                          })
                                          .exactOptional(),
                                        bitrate: z
                                          .string()
                                          .meta({
                                            description:
                                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                          })
                                          .exactOptional(),
                                        jitter: z
                                          .string()
                                          .meta({
                                            description:
                                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        latency: z
                                          .string()
                                          .meta({
                                            description:
                                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                          })
                                          .exactOptional(),
                                        max_loss: z
                                          .string()
                                          .meta({
                                            description:
                                              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'QoS metrics on video output received by a participant who joined the meeting via a Cloud Room Connector.',
                                      })
                                      .exactOptional(),
                                    video_input: z
                                      .intersection(
                                        z
                                          .object({
                                            avg_loss: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              })
                                              .exactOptional(),
                                            bitrate: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              })
                                              .exactOptional(),
                                            jitter: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              })
                                              .exactOptional(),
                                            latency: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              })
                                              .exactOptional(),
                                            max_loss: z
                                              .string()
                                              .meta({
                                                description:
                                                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              })
                                              .exactOptional(),
                                          })
                                          .meta({ description: 'Quality of Service object.' }),
                                        z.object({
                                          frame_rate: z
                                            .string()
                                            .meta({
                                              description:
                                                'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                            })
                                            .exactOptional(),
                                          resolution: z
                                            .string()
                                            .meta({
                                              description:
                                                'The number of pixels in each dimension that can be displayed by your video camera.',
                                            })
                                            .exactOptional(),
                                        }),
                                      )
                                      .meta({ description: 'Quality of service object.' })
                                      .exactOptional(),
                                    video_output: z
                                      .intersection(
                                        z
                                          .object({
                                            avg_loss: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              })
                                              .exactOptional(),
                                            bitrate: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              })
                                              .exactOptional(),
                                            jitter: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              })
                                              .exactOptional(),
                                            latency: z
                                              .string()
                                              .meta({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              })
                                              .exactOptional(),
                                            max_loss: z
                                              .string()
                                              .meta({
                                                description:
                                                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              })
                                              .exactOptional(),
                                          })
                                          .meta({ description: 'Quality of Service object.' }),
                                        z.object({
                                          frame_rate: z
                                            .string()
                                            .meta({
                                              description:
                                                'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                            })
                                            .exactOptional(),
                                          resolution: z
                                            .string()
                                            .meta({
                                              description:
                                                'The number of pixels in each dimension that can be displayed by your video camera.',
                                            })
                                            .exactOptional(),
                                        }),
                                      )
                                      .meta({ description: 'Quality of service object.' })
                                      .exactOptional(),
                                  }),
                                )
                                .meta({ description: 'Quality of service provided to the user.' })
                                .exactOptional(),
                              version: z
                                .string()
                                .meta({ description: "Participant's Zoom Client version." })
                                .exactOptional(),
                            })
                            .meta({ description: 'Participant QOS.' }),
                        )
                        .meta({ description: 'Array of user objects.' })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'Participant QOS list.' }),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200`<br>\nWebinar participants returned.<br>\nOnly available for paid accounts that have enabled the Dashboard feature.',
        },
        '300': {
          description: '**Error Code:** `300`<br>\nCan not access webinar info, {webinarId}.',
        },
        '404': {
          description:
            "**HTTP Status Code:** `404`<br>\n**Error Code:** `3001`<br>\nThis webinar's detail is not available or the Webinar ID is not valid.<br>\nThis webinar has not ended yet.",
        },
      },
      security: [{ OAuth: [] }],
      summary: 'List webinar participant QoS',
      tags: ['Dashboards'],
    }),
    validator('param', z.object({ webinarId: z.string() })),
    validator(
      'query',
      z.object({
        type: z.enum(['past', 'live']).default('live').exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(10),
          )
          .default(1)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/webinars/:webinarId/participants/satisfaction',
    describeRoute({
      description:
        'When a Webinar ends, each attendee will be prompted to share their Webinar experience by clicking either thumbs up or thumbs down. Use this API to retrieve the feedback submitted for a specific webinar. Note that this API only works for meetings scheduled after December 20, 2020.\n\n**Prerequisites:**\n* [Feedback to Zoom](https://support.zoom.us/hc/en-us/articles/115005838023) setting must be enabled by the participant prior to the meeting.\n* The user making the API request must be enrolled in a Business or a higher plan.\n\n\n<br> **Scope:** `dashboard_webinars:read:admin`\n\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>',
      operationId: 'participantWebinarFeedback',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    next_page_token: '',
                    page_size: 1,
                    participants: [
                      {
                        date_time: '2021-02-21T18:48:06.423Z',
                        email: 'RB6iBb@aWlMmuZFPVjptyOCzNgpi.mx',
                        quality: 'GOOD',
                        user_id: 'aegr46312rum',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                z.object({
                  next_page_token: z
                    .string()
                    .meta({
                      description:
                        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                    })
                    .exactOptional(),
                  page_size: z
                    .int()
                    .meta({
                      description: 'The number of records returned within a single API call.',
                    })
                    .exactOptional(),
                  participants: z
                    .array(
                      z.object({
                        date_time: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description: 'Date and time at which the feedback was submitted.',
                          })
                          .exactOptional(),
                        email: z
                          .email()
                          .meta({ description: 'Email address of the participant.' })
                          .exactOptional(),
                        quality: z
                          .enum(['GOOD', 'NOT GOOD'])
                          .meta({
                            description:
                              'Feedback submitted by the participant. \n\n* `GOOD`: Thumbs up.\n* `NOT GOOD`: Thumbs down.',
                          })
                          .exactOptional(),
                        user_id: z
                          .string()
                          .meta({ description: 'User ID of the participant.' })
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
                  next_page_token: z
                    .string()
                    .meta({
                      description:
                        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                    })
                    .exactOptional(),
                  page_size: z
                    .int()
                    .meta({
                      description: 'The number of records returned within a single API call.',
                    })
                    .exactOptional(),
                  participants: z
                    .array(
                      z.object({
                        date_time: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description: 'Date and time at which the feedback was submitted.',
                          })
                          .exactOptional(),
                        email: z
                          .email()
                          .meta({ description: 'Email address of the participant.' })
                          .exactOptional(),
                        quality: z
                          .enum(['GOOD', 'NOT GOOD'])
                          .meta({
                            description:
                              'Feedback submitted by the participant. \n\n* `GOOD`: Thumbs up.\n* `NOT GOOD`: Thumbs down.',
                          })
                          .exactOptional(),
                        user_id: z
                          .string()
                          .meta({ description: 'User ID of the participant.' })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\n\n',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\n**Error Code:** `200`<br>\nOnly available for paid accounts that have dashboard feature enabled.\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\n**Error Code:** `3001`<br>\nWebinar ID is invalid or not end.',
        },
      },
      summary: 'Get post webinar feedback',
      tags: ['Dashboards'],
    }),
    validator('param', z.object({ webinarId: z.string() })),
    validator(
      'query',
      z.object({
        type: z.enum(['past', 'pastOne', 'live']).default('live').exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(30)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/webinars/:webinarId/participants/sharing',
    describeRoute({
      description:
        'Retrieve the sharing and recording details of participants from live or past webinars. <br><br>\n**Scopes:** `dashboard_webinars:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy` <br>\n**Prerequisites:**<br>\n* Business, Education or API Plan with Webinar add-on.\n\n',
      operationId: 'dashboardWebinarParticipantShare',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    next_page_token: 'string',
                    page_count: 'integer',
                    page_size: 'integer',
                    participants: [
                      {
                        details: [{ content: 'string', end_time: 'string', start_time: 'string' }],
                        id: 'string',
                        user_id: 'string',
                        user_name: 'string',
                      },
                    ],
                    total_records: 'integer',
                  },
                },
              },
              schema: resolver(
                z.intersection(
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
                        .meta({ description: 'The number of pages returned for the request made.' })
                        .exactOptional(),
                      page_size: z
                        .int()
                        .max(300)
                        .default(30)
                        .meta({
                          description: 'The number of records returned within a single API call.',
                        })
                        .exactOptional(),
                      total_records: z
                        .int()
                        .meta({ description: 'The number of all records available across pages.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Pagination object.' }),
                  z.object({
                    participants: z
                      .array(
                        z.object({
                          details: z
                            .array(
                              z.object({
                                content: z
                                  .string()
                                  .meta({ description: 'Type of content shared.' })
                                  .exactOptional(),
                                end_time: z
                                  .string()
                                  .meta({ description: 'End time of sharing.' })
                                  .exactOptional(),
                                start_time: z
                                  .string()
                                  .meta({ description: 'Start time of sharing.' })
                                  .exactOptional(),
                              }),
                            )
                            .meta({ description: 'Array of sharing and recording details.' })
                            .exactOptional(),
                          id: z
                            .string()
                            .meta({
                              description:
                                'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
                            })
                            .exactOptional(),
                          user_id: z
                            .string()
                            .meta({
                              description:
                                'Participant ID. This is a unique ID assigned to the participant joining a meeting and is valid for that meeting only.',
                            })
                            .exactOptional(),
                          user_name: z
                            .string()
                            .meta({ description: 'Participant display name.' })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: 'Array of participants.' })
                      .exactOptional(),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.intersection(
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
                        .meta({ description: 'The number of pages returned for the request made.' })
                        .exactOptional(),
                      page_size: z
                        .int()
                        .max(300)
                        .default(30)
                        .meta({
                          description: 'The number of records returned within a single API call.',
                        })
                        .exactOptional(),
                      total_records: z
                        .int()
                        .meta({ description: 'The number of all records available across pages.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Pagination object.' }),
                  z.object({
                    participants: z
                      .array(
                        z.object({
                          details: z
                            .array(
                              z.object({
                                content: z
                                  .string()
                                  .meta({ description: 'Type of content shared.' })
                                  .exactOptional(),
                                end_time: z
                                  .string()
                                  .meta({ description: 'End time of sharing.' })
                                  .exactOptional(),
                                start_time: z
                                  .string()
                                  .meta({ description: 'Start time of sharing.' })
                                  .exactOptional(),
                              }),
                            )
                            .meta({ description: 'Array of sharing and recording details.' })
                            .exactOptional(),
                          id: z
                            .string()
                            .meta({
                              description:
                                'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
                            })
                            .exactOptional(),
                          user_id: z
                            .string()
                            .meta({
                              description:
                                'Participant ID. This is a unique ID assigned to the participant joining a meeting and is valid for that meeting only.',
                            })
                            .exactOptional(),
                          user_name: z
                            .string()
                            .meta({ description: 'Participant display name.' })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: 'Array of participants.' })
                      .exactOptional(),
                  }),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200`<br>\nWebinar participants returned.<br>\nOnly available for paid accounts that have enabled the Dashboard feature.',
        },
        '300': {
          description: '**Error Code:** `300`<br>\nCan not access webinar info, {webinarId}.',
        },
        '404': {
          description:
            "**HTTP Status Code:** `404`<br>\n**Error Code:** `3001`<br>\nThis webinar's detail info is not available or ID is not valid.<br>\nThis webinar has not ended yet.",
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get sharing/recording details',
      tags: ['Dashboards'],
    }),
    validator('param', z.object({ webinarId: z.string() })),
    validator(
      'query',
      z.object({
        type: z.enum(['past', 'live']).default('live').exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(30)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/webinars/:webinarId/participants/:participantId/qos',
    describeRoute({
      description:
        'Retrieve details on the quality of service that participants from live or past webinars recieved.<br>This data indicates the connection quality for sending/receiving video, audio, and shared content. If nothing is being sent or received at that time, no information will be shown in the fields.<br>\n**Scopes:** `dashboard_webinars:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy` <br>\n**Prerequisites:** <br>\n* Business, Education or API Plan with Zoom Rooms set up.\n',
      operationId: 'dashboardWebinarParticipantQOS',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    device: 'string',
                    domain: 'string',
                    harddisk_id: 'string',
                    ip_address: 'string',
                    join_time: 'string [date-time]',
                    leave_time: 'string [date-time]',
                    location: 'string',
                    mac_addr: 'string',
                    pc_name: 'string',
                    user_id: 'string [uuid]',
                    user_name: 'string',
                    user_qos: [
                      {
                        as_input: {
                          avg_loss: 'string',
                          bitrate: 'string',
                          frame_rate: 'string',
                          jitter: 'string',
                          latency: 'string',
                          max_loss: 'string',
                          resolution: 'string',
                        },
                        as_output: {
                          avg_loss: 'string',
                          bitrate: 'string',
                          frame_rate: 'string',
                          jitter: 'string',
                          latency: 'string',
                          max_loss: 'string',
                          resolution: 'string',
                        },
                        audio_input: {
                          avg_loss: 'string',
                          bitrate: 'string',
                          jitter: 'string',
                          latency: 'string',
                          max_loss: 'string',
                        },
                        audio_output: {
                          avg_loss: 'string',
                          bitrate: 'string',
                          jitter: 'string',
                          latency: 'string',
                          max_loss: 'string',
                        },
                        cpu_usage: {
                          system_max_cpu_usage: 'string',
                          zoom_avg_cpu_usage: 'string',
                          zoom_max_cpu_usage: 'string',
                          zoom_min_cpu_usage: 'string',
                        },
                        date_time: 'string [date-time]',
                        video_input: {
                          avg_loss: 'string',
                          bitrate: 'string',
                          frame_rate: 'string',
                          jitter: 'string',
                          latency: 'string',
                          max_loss: 'string',
                          resolution: 'string',
                        },
                        video_output: {
                          avg_loss: 'string',
                          bitrate: 'string',
                          frame_rate: 'string',
                          jitter: 'string',
                          latency: 'string',
                          max_loss: 'string',
                          resolution: 'string',
                        },
                      },
                    ],
                    version: 'string',
                  },
                },
              },
              schema: resolver(
                z
                  .object({
                    device: z
                      .string()
                      .meta({
                        description:
                          'The type of device using which the participant joined the meeting.',
                      })
                      .exactOptional(),
                    domain: z
                      .string()
                      .meta({ description: "Participant's PC domain." })
                      .exactOptional(),
                    harddisk_id: z
                      .string()
                      .meta({ description: "Participant's hard disk ID." })
                      .exactOptional(),
                    ip_address: z
                      .string()
                      .meta({ description: "Participant's IP address." })
                      .exactOptional(),
                    join_time: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'The time at which participant joined the meeting.' })
                      .exactOptional(),
                    leave_time: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'The time at which participant left the meeting.' })
                      .exactOptional(),
                    location: z
                      .string()
                      .meta({ description: "Participant's location." })
                      .exactOptional(),
                    mac_addr: z
                      .string()
                      .meta({ description: "Participant's MAC address." })
                      .exactOptional(),
                    pc_name: z
                      .string()
                      .meta({ description: "Participant's PC name." })
                      .exactOptional(),
                    user_id: z.uuid().meta({ description: 'Participant ID.' }).exactOptional(),
                    user_name: z
                      .string()
                      .meta({ description: 'Participant display name.' })
                      .exactOptional(),
                    user_qos: z
                      .array(
                        z.object({
                          as_device_from_crc: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'QoS metrics on screen shares by a participant who joined the meeting via a Cloud Room Connector.',
                            })
                            .exactOptional(),
                          as_device_to_crc: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'QoS metrics on screen shares output being received by a participant who joined the meeting via a Cloud Room Connector.',
                            })
                            .exactOptional(),
                          as_input: z
                            .intersection(
                              z
                                .object({
                                  avg_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    })
                                    .exactOptional(),
                                  bitrate: z
                                    .string()
                                    .meta({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    })
                                    .exactOptional(),
                                  jitter: z
                                    .string()
                                    .meta({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  latency: z
                                    .string()
                                    .meta({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  max_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Quality of Service object.' }),
                              z.object({
                                frame_rate: z
                                  .string()
                                  .meta({
                                    description:
                                      'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                  })
                                  .exactOptional(),
                                resolution: z
                                  .string()
                                  .meta({
                                    description:
                                      'The number of pixels in each dimension that can be displayed by your video camera.',
                                  })
                                  .exactOptional(),
                              }),
                            )
                            .meta({ description: 'Quality of service object.' })
                            .exactOptional(),
                          as_output: z
                            .intersection(
                              z
                                .object({
                                  avg_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    })
                                    .exactOptional(),
                                  bitrate: z
                                    .string()
                                    .meta({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    })
                                    .exactOptional(),
                                  jitter: z
                                    .string()
                                    .meta({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  latency: z
                                    .string()
                                    .meta({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  max_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Quality of Service object.' }),
                              z.object({
                                frame_rate: z
                                  .string()
                                  .meta({
                                    description:
                                      'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                  })
                                  .exactOptional(),
                                resolution: z
                                  .string()
                                  .meta({
                                    description:
                                      'The number of pixels in each dimension that can be displayed by your video camera.',
                                  })
                                  .exactOptional(),
                              }),
                            )
                            .meta({ description: 'Quality of service object.' })
                            .exactOptional(),
                          audio_device_from_crc: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'QoS metrics on audio being sent by a participant who joined the meeting via a Cloud Room Connector.',
                            })
                            .exactOptional(),
                          audio_device_to_crc: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'QoS metrics on audio received by a participant who joined the meeting via a Cloud Room Connector.',
                            })
                            .exactOptional(),
                          audio_input: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'Quality of Service object.' })
                            .exactOptional(),
                          audio_output: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'Quality of Service object.' })
                            .exactOptional(),
                          cpu_usage: z
                            .object({
                              system_max_cpu_usage: z
                                .string()
                                .meta({ description: 'System Maximum CPU Usage' })
                                .exactOptional(),
                              zoom_avg_cpu_usage: z
                                .string()
                                .meta({ description: 'Zoom Average CPU Usage' })
                                .exactOptional(),
                              zoom_max_cpu_usage: z
                                .string()
                                .meta({ description: 'Zoom Maximum CPU Usage' })
                                .exactOptional(),
                              zoom_min_cpu_usage: z
                                .string()
                                .meta({ description: 'Zoom Minimum CPU Usage' })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          date_time: z.iso
                            .datetime({ offset: true })
                            .meta({ description: 'Date-time of QOS' })
                            .exactOptional(),
                          video_device_from_crc: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'QoS metrics on video input being sent from a Cloud Room Connector used by the participant to join the meeting.',
                            })
                            .exactOptional(),
                          video_device_to_crc: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'QoS metrics on video output received by a participant who joined the meeting via a Cloud Room Connector.',
                            })
                            .exactOptional(),
                          video_input: z
                            .intersection(
                              z
                                .object({
                                  avg_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    })
                                    .exactOptional(),
                                  bitrate: z
                                    .string()
                                    .meta({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    })
                                    .exactOptional(),
                                  jitter: z
                                    .string()
                                    .meta({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  latency: z
                                    .string()
                                    .meta({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  max_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Quality of Service object.' }),
                              z.object({
                                frame_rate: z
                                  .string()
                                  .meta({
                                    description:
                                      'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                  })
                                  .exactOptional(),
                                resolution: z
                                  .string()
                                  .meta({
                                    description:
                                      'The number of pixels in each dimension that can be displayed by your video camera.',
                                  })
                                  .exactOptional(),
                              }),
                            )
                            .meta({ description: 'Quality of service object.' })
                            .exactOptional(),
                          video_output: z
                            .intersection(
                              z
                                .object({
                                  avg_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    })
                                    .exactOptional(),
                                  bitrate: z
                                    .string()
                                    .meta({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    })
                                    .exactOptional(),
                                  jitter: z
                                    .string()
                                    .meta({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  latency: z
                                    .string()
                                    .meta({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  max_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Quality of Service object.' }),
                              z.object({
                                frame_rate: z
                                  .string()
                                  .meta({
                                    description:
                                      'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                  })
                                  .exactOptional(),
                                resolution: z
                                  .string()
                                  .meta({
                                    description:
                                      'The number of pixels in each dimension that can be displayed by your video camera.',
                                  })
                                  .exactOptional(),
                              }),
                            )
                            .meta({ description: 'Quality of service object.' })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: 'Quality of service provided to the user.' })
                      .exactOptional(),
                    version: z
                      .string()
                      .meta({ description: "Participant's Zoom Client version." })
                      .exactOptional(),
                  })
                  .meta({ description: 'Participant QOS.' }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z
                  .object({
                    device: z
                      .string()
                      .meta({
                        description:
                          'The type of device using which the participant joined the meeting.',
                      })
                      .exactOptional(),
                    domain: z
                      .string()
                      .meta({ description: "Participant's PC domain." })
                      .exactOptional(),
                    harddisk_id: z
                      .string()
                      .meta({ description: "Participant's hard disk ID." })
                      .exactOptional(),
                    ip_address: z
                      .string()
                      .meta({ description: "Participant's IP address." })
                      .exactOptional(),
                    join_time: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'The time at which participant joined the meeting.' })
                      .exactOptional(),
                    leave_time: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'The time at which participant left the meeting.' })
                      .exactOptional(),
                    location: z
                      .string()
                      .meta({ description: "Participant's location." })
                      .exactOptional(),
                    mac_addr: z
                      .string()
                      .meta({ description: "Participant's MAC address." })
                      .exactOptional(),
                    pc_name: z
                      .string()
                      .meta({ description: "Participant's PC name." })
                      .exactOptional(),
                    user_id: z.uuid().meta({ description: 'Participant ID.' }).exactOptional(),
                    user_name: z
                      .string()
                      .meta({ description: 'Participant display name.' })
                      .exactOptional(),
                    user_qos: z
                      .array(
                        z.object({
                          as_device_from_crc: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'QoS metrics on screen shares by a participant who joined the meeting via a Cloud Room Connector.',
                            })
                            .exactOptional(),
                          as_device_to_crc: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'QoS metrics on screen shares output being received by a participant who joined the meeting via a Cloud Room Connector.',
                            })
                            .exactOptional(),
                          as_input: z
                            .intersection(
                              z
                                .object({
                                  avg_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    })
                                    .exactOptional(),
                                  bitrate: z
                                    .string()
                                    .meta({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    })
                                    .exactOptional(),
                                  jitter: z
                                    .string()
                                    .meta({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  latency: z
                                    .string()
                                    .meta({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  max_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Quality of Service object.' }),
                              z.object({
                                frame_rate: z
                                  .string()
                                  .meta({
                                    description:
                                      'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                  })
                                  .exactOptional(),
                                resolution: z
                                  .string()
                                  .meta({
                                    description:
                                      'The number of pixels in each dimension that can be displayed by your video camera.',
                                  })
                                  .exactOptional(),
                              }),
                            )
                            .meta({ description: 'Quality of service object.' })
                            .exactOptional(),
                          as_output: z
                            .intersection(
                              z
                                .object({
                                  avg_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    })
                                    .exactOptional(),
                                  bitrate: z
                                    .string()
                                    .meta({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    })
                                    .exactOptional(),
                                  jitter: z
                                    .string()
                                    .meta({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  latency: z
                                    .string()
                                    .meta({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  max_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Quality of Service object.' }),
                              z.object({
                                frame_rate: z
                                  .string()
                                  .meta({
                                    description:
                                      'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                  })
                                  .exactOptional(),
                                resolution: z
                                  .string()
                                  .meta({
                                    description:
                                      'The number of pixels in each dimension that can be displayed by your video camera.',
                                  })
                                  .exactOptional(),
                              }),
                            )
                            .meta({ description: 'Quality of service object.' })
                            .exactOptional(),
                          audio_device_from_crc: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'QoS metrics on audio being sent by a participant who joined the meeting via a Cloud Room Connector.',
                            })
                            .exactOptional(),
                          audio_device_to_crc: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'QoS metrics on audio received by a participant who joined the meeting via a Cloud Room Connector.',
                            })
                            .exactOptional(),
                          audio_input: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'Quality of Service object.' })
                            .exactOptional(),
                          audio_output: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'Quality of Service object.' })
                            .exactOptional(),
                          cpu_usage: z
                            .object({
                              system_max_cpu_usage: z
                                .string()
                                .meta({ description: 'System Maximum CPU Usage' })
                                .exactOptional(),
                              zoom_avg_cpu_usage: z
                                .string()
                                .meta({ description: 'Zoom Average CPU Usage' })
                                .exactOptional(),
                              zoom_max_cpu_usage: z
                                .string()
                                .meta({ description: 'Zoom Maximum CPU Usage' })
                                .exactOptional(),
                              zoom_min_cpu_usage: z
                                .string()
                                .meta({ description: 'Zoom Minimum CPU Usage' })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          date_time: z.iso
                            .datetime({ offset: true })
                            .meta({ description: 'Date-time of QOS' })
                            .exactOptional(),
                          video_device_from_crc: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'QoS metrics on video input being sent from a Cloud Room Connector used by the participant to join the meeting.',
                            })
                            .exactOptional(),
                          video_device_to_crc: z
                            .object({
                              avg_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                })
                                .exactOptional(),
                              bitrate: z
                                .string()
                                .meta({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                })
                                .exactOptional(),
                              jitter: z
                                .string()
                                .meta({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              latency: z
                                .string()
                                .meta({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                })
                                .exactOptional(),
                              max_loss: z
                                .string()
                                .meta({
                                  description:
                                    'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'QoS metrics on video output received by a participant who joined the meeting via a Cloud Room Connector.',
                            })
                            .exactOptional(),
                          video_input: z
                            .intersection(
                              z
                                .object({
                                  avg_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    })
                                    .exactOptional(),
                                  bitrate: z
                                    .string()
                                    .meta({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    })
                                    .exactOptional(),
                                  jitter: z
                                    .string()
                                    .meta({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  latency: z
                                    .string()
                                    .meta({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  max_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Quality of Service object.' }),
                              z.object({
                                frame_rate: z
                                  .string()
                                  .meta({
                                    description:
                                      'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                  })
                                  .exactOptional(),
                                resolution: z
                                  .string()
                                  .meta({
                                    description:
                                      'The number of pixels in each dimension that can be displayed by your video camera.',
                                  })
                                  .exactOptional(),
                              }),
                            )
                            .meta({ description: 'Quality of service object.' })
                            .exactOptional(),
                          video_output: z
                            .intersection(
                              z
                                .object({
                                  avg_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    })
                                    .exactOptional(),
                                  bitrate: z
                                    .string()
                                    .meta({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    })
                                    .exactOptional(),
                                  jitter: z
                                    .string()
                                    .meta({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  latency: z
                                    .string()
                                    .meta({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    })
                                    .exactOptional(),
                                  max_loss: z
                                    .string()
                                    .meta({
                                      description:
                                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Quality of Service object.' }),
                              z.object({
                                frame_rate: z
                                  .string()
                                  .meta({
                                    description:
                                      'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                  })
                                  .exactOptional(),
                                resolution: z
                                  .string()
                                  .meta({
                                    description:
                                      'The number of pixels in each dimension that can be displayed by your video camera.',
                                  })
                                  .exactOptional(),
                              }),
                            )
                            .meta({ description: 'Quality of service object.' })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: 'Quality of service provided to the user.' })
                      .exactOptional(),
                    version: z
                      .string()
                      .meta({ description: "Participant's Zoom Client version." })
                      .exactOptional(),
                  })
                  .meta({ description: 'Participant QOS.' }),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nWebinar participant QOS returned.',
        },
        '300': {
          description: '**Error Code:** `300`<br>\nCan not access webinar info, {webinarId}.',
        },
        '404': {
          description:
            "**HTTP Status Code:** `404`<br>\n**Error Code:** `3001`<br>\nThis webinar's detail info is not available or ID is not valid.",
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get webinar participant QoS',
      tags: ['Dashboards'],
    }),
    validator('param', z.object({ webinarId: z.string(), participantId: z.string() })),
    validator(
      'query',
      z.object({ type: z.enum(['past', 'live']).default('live').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/zoomrooms',
    describeRoute({
      description:
        'List information on all Zoom Rooms in an account.<br><br>\n**Scopes:** `dashboard_zr:read:admin`\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Resource-intensive`<br>\n **Prerequisites:**<br>\n* Business, Education or API Plan with Zoom Rooms set up.\n\n\n',
      operationId: 'dashboardZoomRooms',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    page_count: 1,
                    page_number: 1,
                    page_size: 30,
                    total_records: 1,
                    zoom_rooms: [
                      {
                        account_type: 'Work Email',
                        calendar_name: 'ghjghdjd@sjdfhjdf.gjgg',
                        camera: 'Integrated Webcam',
                        device_ip: 'Computer : 10.10.26.49',
                        email: 'ghjghdjd@sjdfhjdf.gjgg',
                        health: 'critical',
                        id: 'EbgjgjhghZY9wh0A',
                        issues: ['Zoom room is offline'],
                        last_start_time: '2019-08-29T16:37:07Z',
                        microphone: 'Microphone Array (Realtek Audio)',
                        room_name: 'testZoomRoom',
                        speaker: 'Speakers / Headphones (Realtek Audio)',
                        status: 'Offline',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                z
                  .intersection(
                    z
                      .object({
                        next_page_token: z.string().exactOptional(),
                        page_count: z
                          .int()
                          .meta({
                            description: 'The number of pages returned for the request made.',
                          })
                          .exactOptional(),
                        page_number: z
                          .int()
                          .default(1)
                          .meta({ description: 'The page number of the current results.' })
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
                      zoom_rooms: z
                        .array(
                          z
                            .object({
                              account_type: z
                                .string()
                                .meta({ description: 'Zoom room email type.' })
                                .exactOptional(),
                              calender_name: z
                                .string()
                                .meta({ description: 'Zoom calendar name.' })
                                .exactOptional(),
                              camera: z
                                .string()
                                .meta({ description: 'Zoom room camera.' })
                                .exactOptional(),
                              device_ip: z
                                .string()
                                .meta({ description: 'Zoom room device IP.' })
                                .exactOptional(),
                              email: z
                                .string()
                                .meta({ description: 'Zoom room email.' })
                                .exactOptional(),
                              health: z.string().exactOptional(),
                              id: z.string().meta({ description: 'Zoom room ID.' }).exactOptional(),
                              issues: z
                                .array(z.string())
                                .meta({ description: 'Zoom Room issues.' })
                                .exactOptional(),
                              last_start_time: z
                                .string()
                                .meta({ description: 'Zoom room last start time.' })
                                .exactOptional(),
                              location: z
                                .string()
                                .meta({ description: 'Zoom room location.' })
                                .exactOptional(),
                              microphone: z
                                .string()
                                .meta({ description: 'Zoom room microphone.' })
                                .exactOptional(),
                              room_name: z
                                .string()
                                .meta({ description: 'Zoom room name.' })
                                .exactOptional(),
                              speaker: z
                                .string()
                                .meta({ description: 'Zoom room speaker.' })
                                .exactOptional(),
                              status: z
                                .string()
                                .meta({ description: 'Zoom room status.' })
                                .exactOptional(),
                            })
                            .meta({ description: 'Zoom room.' }),
                        )
                        .meta({ description: 'Array of Zoom Rooms' })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'Zoom Room List' }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z
                  .intersection(
                    z
                      .object({
                        next_page_token: z.string().exactOptional(),
                        page_count: z
                          .int()
                          .meta({
                            description: 'The number of pages returned for the request made.',
                          })
                          .exactOptional(),
                        page_number: z
                          .int()
                          .default(1)
                          .meta({ description: 'The page number of the current results.' })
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
                      zoom_rooms: z
                        .array(
                          z
                            .object({
                              account_type: z
                                .string()
                                .meta({ description: 'Zoom room email type.' })
                                .exactOptional(),
                              calender_name: z
                                .string()
                                .meta({ description: 'Zoom calendar name.' })
                                .exactOptional(),
                              camera: z
                                .string()
                                .meta({ description: 'Zoom room camera.' })
                                .exactOptional(),
                              device_ip: z
                                .string()
                                .meta({ description: 'Zoom room device IP.' })
                                .exactOptional(),
                              email: z
                                .string()
                                .meta({ description: 'Zoom room email.' })
                                .exactOptional(),
                              health: z.string().exactOptional(),
                              id: z.string().meta({ description: 'Zoom room ID.' }).exactOptional(),
                              issues: z
                                .array(z.string())
                                .meta({ description: 'Zoom Room issues.' })
                                .exactOptional(),
                              last_start_time: z
                                .string()
                                .meta({ description: 'Zoom room last start time.' })
                                .exactOptional(),
                              location: z
                                .string()
                                .meta({ description: 'Zoom room location.' })
                                .exactOptional(),
                              microphone: z
                                .string()
                                .meta({ description: 'Zoom room microphone.' })
                                .exactOptional(),
                              room_name: z
                                .string()
                                .meta({ description: 'Zoom room name.' })
                                .exactOptional(),
                              speaker: z
                                .string()
                                .meta({ description: 'Zoom room speaker.' })
                                .exactOptional(),
                              status: z
                                .string()
                                .meta({ description: 'Zoom room status.' })
                                .exactOptional(),
                            })
                            .meta({ description: 'Zoom room.' }),
                        )
                        .meta({ description: 'Array of Zoom Rooms' })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'Zoom Room List' }),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200`<br>\nList of Zoom rooms returned.<br>\nOnly available for paid accounts that have enabled the Dashboard feature.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'List Zoom Rooms',
      tags: ['Dashboards'],
    }),
    validator(
      'query',
      z.object({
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
  .get(
    '/metrics/zoomrooms/issues',
    describeRoute({
      description:
        'Get top 25 issues of Zoom Rooms.<br>\n**Scopes:** `dashboard_zr:read:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n **Prerequisites:**<br>\n* Business, Education or API Plan with Zoom Rooms set up.\n\n',
      operationId: 'dashboardZoomRoomIssue',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    from: '2019-08-15',
                    room_issues: [
                      { issue_name: 'Controller disconnected', zoom_rooms_count: 1 },
                      { issue_name: 'Controller is not charging', zoom_rooms_count: 1 },
                    ],
                    to: '2019-09-15',
                    total_records: 2,
                  },
                },
              },
              schema: resolver(
                z.intersection(
                  z.object({
                    from: z.iso
                      .date()
                      .meta({ description: 'Start date for this report' })
                      .exactOptional(),
                    to: z.iso
                      .date()
                      .meta({ description: 'End date for this report' })
                      .exactOptional(),
                    total_records: z
                      .int()
                      .meta({ description: 'The number of all records available across pages' })
                      .exactOptional(),
                  }),
                  z.object({
                    issues: z
                      .array(
                        z.object({
                          issue_name: z
                            .string()
                            .meta({
                              description:
                                'Issue Name.<br> The value of the this field could be one of the following:<br>\n* `Room Controller disconnected`<br>\n* `Room Controller connected`\n* `Selected camera has disconnected`\n* `Selected camera is reconnected`\n* `Selected microphone has disconnected`\n* `Selected microphone is reconnected`\n* `Selected speaker has disconnected`\n* `Selected speaker is reconnected`\n* `Zoom room is offline`\n* `Zoom room is online`\n* `High CPU usage is detected`\n* `Low bandwidth network is detected`\n* `{name} battery is low`\n* `{name} battery is normal`\n* `{name} disconnected`\n* `{name} connected`\n* `{name} is not charging`\n\nPossible values for {name}: <br>\n* Zoom Rooms Computer \n* Controller\n* Scheduling Display',
                            })
                            .exactOptional(),
                          zoom_rooms_count: z
                            .int()
                            .meta({ description: 'Zoom Room Count of Issue' })
                            .exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.intersection(
                  z.object({
                    from: z.iso
                      .date()
                      .meta({ description: 'Start date for this report' })
                      .exactOptional(),
                    to: z.iso
                      .date()
                      .meta({ description: 'End date for this report' })
                      .exactOptional(),
                    total_records: z
                      .int()
                      .meta({ description: 'The number of all records available across pages' })
                      .exactOptional(),
                  }),
                  z.object({
                    issues: z
                      .array(
                        z.object({
                          issue_name: z
                            .string()
                            .meta({
                              description:
                                'Issue Name.<br> The value of the this field could be one of the following:<br>\n* `Room Controller disconnected`<br>\n* `Room Controller connected`\n* `Selected camera has disconnected`\n* `Selected camera is reconnected`\n* `Selected microphone has disconnected`\n* `Selected microphone is reconnected`\n* `Selected speaker has disconnected`\n* `Selected speaker is reconnected`\n* `Zoom room is offline`\n* `Zoom room is online`\n* `High CPU usage is detected`\n* `Low bandwidth network is detected`\n* `{name} battery is low`\n* `{name} battery is normal`\n* `{name} disconnected`\n* `{name} connected`\n* `{name} is not charging`\n\nPossible values for {name}: <br>\n* Zoom Rooms Computer \n* Controller\n* Scheduling Display',
                            })
                            .exactOptional(),
                          zoom_rooms_count: z
                            .int()
                            .meta({ description: 'Zoom Room Count of Issue' })
                            .exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nZoom Room Issue details returned',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get top 25 issues of Zoom Rooms',
      tags: ['Dashboards'],
    }),
    validator('query', z.object({ from: z.iso.date(), to: z.iso.date() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/zoomrooms/:zoomroomId',
    describeRoute({
      description:
        'The Zoom Rooms dashboard metrics lets you know the type of configuration a Zoom room has and details on the meetings held in that room. \n\nUse this API to retrieve information on a specific room.<br><br>\n**Scopes:** `dashboard_zr:read:admin`<br> <br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`**Prerequisites:**<br>\n* Business, Education or API Plan with Zoom Rooms set up.\n',
      operationId: 'dashboardZoomRoom',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    account_type: 'Work Email',
                    calendar_name: 'testZoomRoom',
                    camera: 'Integrated Webcam',
                    device_ip: 'Computer : 10.10.10.10; Controller : 11.11.11.11',
                    email: 'hdfjdfs@someemail.dhfdhfd',
                    health: 'critical',
                    id: 'fdjdsfdYYYYY',
                    issues: ['Zoom room is offline'],
                    last_start_time: '2020-01-30T17:47:47Z',
                    live_meeting: {},
                    microphone: 'Microphone Array (Realtek Audio)',
                    past_meetings: {
                      from: '2020-03-01',
                      meetings: [],
                      next_page_token: '',
                      page_count: 0,
                      page_size: 30,
                      to: '2020-03-02',
                      total_records: 0,
                    },
                    room_name: 'testZoomRoom',
                    speaker: 'Speakers / Headphones (Realtek Audio)',
                    status: 'Offline',
                  },
                },
              },
              schema: resolver(
                z.intersection(
                  z
                    .object({
                      account_type: z
                        .string()
                        .meta({ description: 'Zoom room email type.' })
                        .exactOptional(),
                      calender_name: z
                        .string()
                        .meta({ description: 'Zoom calendar name.' })
                        .exactOptional(),
                      camera: z.string().meta({ description: 'Zoom room camera.' }).exactOptional(),
                      device_ip: z
                        .string()
                        .meta({ description: 'Zoom room device IP.' })
                        .exactOptional(),
                      email: z.string().meta({ description: 'Zoom room email.' }).exactOptional(),
                      health: z
                        .string()
                        .meta({ description: 'Health of the Zoom Room.' })
                        .exactOptional(),
                      id: z.string().meta({ description: 'Zoom room ID.' }).exactOptional(),
                      issues: z
                        .array(z.string())
                        .meta({ description: 'Issues encountered by the Zoom Room.' })
                        .exactOptional(),
                      last_start_time: z
                        .string()
                        .meta({ description: 'Zoom room last start time.' })
                        .exactOptional(),
                      location: z
                        .string()
                        .meta({ description: 'Zoom room location.' })
                        .exactOptional(),
                      microphone: z
                        .string()
                        .meta({ description: 'Zoom room microphone.' })
                        .exactOptional(),
                      room_name: z
                        .string()
                        .meta({ description: 'Zoom room name.' })
                        .exactOptional(),
                      speaker: z
                        .string()
                        .meta({ description: 'Zoom room speaker.' })
                        .exactOptional(),
                      status: z.string().meta({ description: 'Zoom room status.' }).exactOptional(),
                    })
                    .meta({ description: 'Zoom room.' }),
                  z.object({
                    live_meeting: z
                      .object({
                        custom_keys: z
                          .array(
                            z.object({
                              key: z
                                .string()
                                .max(64)
                                .meta({ description: 'Custom key associated with the meetinh.' })
                                .exactOptional(),
                              value: z
                                .string()
                                .max(256)
                                .meta({
                                  description:
                                    'Value of the custom key associated with the meeting.',
                                })
                                .exactOptional(),
                            }),
                          )
                          .max(10)
                          .meta({ description: 'Custom keys and values assigned to the meeting.' })
                          .exactOptional(),
                        dept: z
                          .string()
                          .meta({ description: 'Department of the host.' })
                          .exactOptional(),
                        duration: z
                          .string()
                          .meta({ description: 'Meeting duration.' })
                          .exactOptional(),
                        email: z
                          .string()
                          .meta({ description: 'Email address of the host.' })
                          .exactOptional(),
                        end_time: z.iso
                          .datetime({ offset: true })
                          .meta({ description: 'Meeting end time.' })
                          .exactOptional(),
                        has_3rd_party_audio: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
                          })
                          .exactOptional(),
                        has_pstn: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates whether or not the PSTN was used in the meeting.',
                          })
                          .exactOptional(),
                        has_recording: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates whether or not the recording feature was used in the meeting. ',
                          })
                          .exactOptional(),
                        has_screen_share: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates whether or not screenshare feature was used in the meeting.',
                          })
                          .exactOptional(),
                        has_sip: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates whether or not someone joined the meeting using SIP.',
                          })
                          .exactOptional(),
                        has_video: z
                          .boolean()
                          .meta({
                            description: 'Indicates whether or not video was used in the meeting.',
                          })
                          .exactOptional(),
                        has_voip: z
                          .boolean()
                          .meta({
                            description: 'Indicates whether or not VoIP was used in the meeting.',
                          })
                          .exactOptional(),
                        host: z
                          .string()
                          .meta({ description: 'Host display name.' })
                          .exactOptional(),
                        id: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description:
                              '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                          })
                          .exactOptional(),
                        in_room_participants: z
                          .int()
                          .meta({
                            description: 'The number of Zoom Room participants in the meeting.',
                          })
                          .exactOptional(),
                        participants: z
                          .int()
                          .meta({ description: 'Meeting participant count.' })
                          .exactOptional(),
                        start_time: z.iso
                          .datetime({ offset: true })
                          .meta({ description: 'Meeting start time.' })
                          .exactOptional(),
                        topic: z.string().meta({ description: 'Meeting topic.' }).exactOptional(),
                        user_type: z
                          .string()
                          .meta({ description: 'License type of the user.' })
                          .exactOptional(),
                        uuid: z
                          .uuid()
                          .meta({
                            description:
                              "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Meeting metric details.' })
                      .exactOptional(),
                    past_meetings: z
                      .intersection(
                        z.intersection(
                          z.object({
                            from: z.iso
                              .date()
                              .meta({
                                description: "Start date for this report in 'yyyy-mm-dd' format.",
                              })
                              .exactOptional(),
                            to: z.iso
                              .date()
                              .meta({
                                description: "End date for this report in 'yyyy-mm-dd' format.",
                              })
                              .exactOptional(),
                          }),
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
                              page_size: z
                                .int()
                                .max(300)
                                .default(30)
                                .meta({
                                  description:
                                    'The number of records returned within a single API call.',
                                })
                                .exactOptional(),
                              total_records: z
                                .int()
                                .meta({
                                  description: 'The number of all records available across pages.',
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'Pagination object.' }),
                        ),
                        z.object({
                          meetings: z
                            .array(
                              z
                                .object({
                                  custom_keys: z
                                    .array(
                                      z.object({
                                        key: z
                                          .string()
                                          .max(64)
                                          .meta({
                                            description: 'Custom key associated with the meetinh.',
                                          })
                                          .exactOptional(),
                                        value: z
                                          .string()
                                          .max(256)
                                          .meta({
                                            description:
                                              'Value of the custom key associated with the meeting.',
                                          })
                                          .exactOptional(),
                                      }),
                                    )
                                    .max(10)
                                    .meta({
                                      description:
                                        'Custom keys and values assigned to the meeting.',
                                    })
                                    .exactOptional(),
                                  dept: z
                                    .string()
                                    .meta({ description: 'Department of the host.' })
                                    .exactOptional(),
                                  duration: z
                                    .string()
                                    .meta({ description: 'Meeting duration.' })
                                    .exactOptional(),
                                  email: z
                                    .string()
                                    .meta({ description: 'Email address of the host.' })
                                    .exactOptional(),
                                  end_time: z.iso
                                    .datetime({ offset: true })
                                    .meta({ description: 'Meeting end time.' })
                                    .exactOptional(),
                                  has_3rd_party_audio: z
                                    .boolean()
                                    .meta({
                                      description:
                                        'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
                                    })
                                    .exactOptional(),
                                  has_pstn: z
                                    .boolean()
                                    .meta({
                                      description:
                                        'Indicates whether or not the PSTN was used in the meeting.',
                                    })
                                    .exactOptional(),
                                  has_recording: z
                                    .boolean()
                                    .meta({
                                      description:
                                        'Indicates whether or not the recording feature was used in the meeting. ',
                                    })
                                    .exactOptional(),
                                  has_screen_share: z
                                    .boolean()
                                    .meta({
                                      description:
                                        'Indicates whether or not screenshare feature was used in the meeting.',
                                    })
                                    .exactOptional(),
                                  has_sip: z
                                    .boolean()
                                    .meta({
                                      description:
                                        'Indicates whether or not someone joined the meeting using SIP.',
                                    })
                                    .exactOptional(),
                                  has_video: z
                                    .boolean()
                                    .meta({
                                      description:
                                        'Indicates whether or not video was used in the meeting.',
                                    })
                                    .exactOptional(),
                                  has_voip: z
                                    .boolean()
                                    .meta({
                                      description:
                                        'Indicates whether or not VoIP was used in the meeting.',
                                    })
                                    .exactOptional(),
                                  host: z
                                    .string()
                                    .meta({ description: 'Host display name.' })
                                    .exactOptional(),
                                  id: z
                                    .union([
                                      z.bigint(),
                                      z.number().int(),
                                      z.string().regex(/^-?\d+$/),
                                    ])
                                    .transform((val) => BigInt(val))
                                    .pipe(z.int64())
                                    .meta({
                                      description:
                                        '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                                    })
                                    .exactOptional(),
                                  in_room_participants: z
                                    .int()
                                    .meta({
                                      description:
                                        'The number of Zoom Room participants in the meeting.',
                                    })
                                    .exactOptional(),
                                  participants: z
                                    .int()
                                    .meta({ description: 'Meeting participant count.' })
                                    .exactOptional(),
                                  start_time: z.iso
                                    .datetime({ offset: true })
                                    .meta({ description: 'Meeting start time.' })
                                    .exactOptional(),
                                  topic: z
                                    .string()
                                    .meta({ description: 'Meeting topic.' })
                                    .exactOptional(),
                                  user_type: z
                                    .string()
                                    .meta({ description: 'License type of the user.' })
                                    .exactOptional(),
                                  uuid: z
                                    .uuid()
                                    .meta({
                                      description:
                                        "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
                                    })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Meeting metric details.' }),
                            )
                            .meta({ description: 'Array of meeting objects.' })
                            .exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.intersection(
                  z
                    .object({
                      account_type: z
                        .string()
                        .meta({ description: 'Zoom room email type.' })
                        .exactOptional(),
                      calender_name: z
                        .string()
                        .meta({ description: 'Zoom calendar name.' })
                        .exactOptional(),
                      camera: z.string().meta({ description: 'Zoom room camera.' }).exactOptional(),
                      device_ip: z
                        .string()
                        .meta({ description: 'Zoom room device IP.' })
                        .exactOptional(),
                      email: z.string().meta({ description: 'Zoom room email.' }).exactOptional(),
                      health: z
                        .string()
                        .meta({ description: 'Health of the Zoom Room.' })
                        .exactOptional(),
                      id: z.string().meta({ description: 'Zoom room ID.' }).exactOptional(),
                      issues: z
                        .array(z.string())
                        .meta({ description: 'Issues encountered by the Zoom Room.' })
                        .exactOptional(),
                      last_start_time: z
                        .string()
                        .meta({ description: 'Zoom room last start time.' })
                        .exactOptional(),
                      location: z
                        .string()
                        .meta({ description: 'Zoom room location.' })
                        .exactOptional(),
                      microphone: z
                        .string()
                        .meta({ description: 'Zoom room microphone.' })
                        .exactOptional(),
                      room_name: z
                        .string()
                        .meta({ description: 'Zoom room name.' })
                        .exactOptional(),
                      speaker: z
                        .string()
                        .meta({ description: 'Zoom room speaker.' })
                        .exactOptional(),
                      status: z.string().meta({ description: 'Zoom room status.' }).exactOptional(),
                    })
                    .meta({ description: 'Zoom room.' }),
                  z.object({
                    live_meeting: z
                      .object({
                        custom_keys: z
                          .array(
                            z.object({
                              key: z
                                .string()
                                .max(64)
                                .meta({ description: 'Custom key associated with the meetinh.' })
                                .exactOptional(),
                              value: z
                                .string()
                                .max(256)
                                .meta({
                                  description:
                                    'Value of the custom key associated with the meeting.',
                                })
                                .exactOptional(),
                            }),
                          )
                          .max(10)
                          .meta({ description: 'Custom keys and values assigned to the meeting.' })
                          .exactOptional(),
                        dept: z
                          .string()
                          .meta({ description: 'Department of the host.' })
                          .exactOptional(),
                        duration: z
                          .string()
                          .meta({ description: 'Meeting duration.' })
                          .exactOptional(),
                        email: z
                          .string()
                          .meta({ description: 'Email address of the host.' })
                          .exactOptional(),
                        end_time: z.iso
                          .datetime({ offset: true })
                          .meta({ description: 'Meeting end time.' })
                          .exactOptional(),
                        has_3rd_party_audio: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
                          })
                          .exactOptional(),
                        has_pstn: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates whether or not the PSTN was used in the meeting.',
                          })
                          .exactOptional(),
                        has_recording: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates whether or not the recording feature was used in the meeting. ',
                          })
                          .exactOptional(),
                        has_screen_share: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates whether or not screenshare feature was used in the meeting.',
                          })
                          .exactOptional(),
                        has_sip: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates whether or not someone joined the meeting using SIP.',
                          })
                          .exactOptional(),
                        has_video: z
                          .boolean()
                          .meta({
                            description: 'Indicates whether or not video was used in the meeting.',
                          })
                          .exactOptional(),
                        has_voip: z
                          .boolean()
                          .meta({
                            description: 'Indicates whether or not VoIP was used in the meeting.',
                          })
                          .exactOptional(),
                        host: z
                          .string()
                          .meta({ description: 'Host display name.' })
                          .exactOptional(),
                        id: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description:
                              '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                          })
                          .exactOptional(),
                        in_room_participants: z
                          .int()
                          .meta({
                            description: 'The number of Zoom Room participants in the meeting.',
                          })
                          .exactOptional(),
                        participants: z
                          .int()
                          .meta({ description: 'Meeting participant count.' })
                          .exactOptional(),
                        start_time: z.iso
                          .datetime({ offset: true })
                          .meta({ description: 'Meeting start time.' })
                          .exactOptional(),
                        topic: z.string().meta({ description: 'Meeting topic.' }).exactOptional(),
                        user_type: z
                          .string()
                          .meta({ description: 'License type of the user.' })
                          .exactOptional(),
                        uuid: z
                          .uuid()
                          .meta({
                            description:
                              "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Meeting metric details.' })
                      .exactOptional(),
                    past_meetings: z
                      .intersection(
                        z.intersection(
                          z.object({
                            from: z.iso
                              .date()
                              .meta({
                                description: "Start date for this report in 'yyyy-mm-dd' format.",
                              })
                              .exactOptional(),
                            to: z.iso
                              .date()
                              .meta({
                                description: "End date for this report in 'yyyy-mm-dd' format.",
                              })
                              .exactOptional(),
                          }),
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
                              page_size: z
                                .int()
                                .max(300)
                                .default(30)
                                .meta({
                                  description:
                                    'The number of records returned within a single API call.',
                                })
                                .exactOptional(),
                              total_records: z
                                .int()
                                .meta({
                                  description: 'The number of all records available across pages.',
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'Pagination object.' }),
                        ),
                        z.object({
                          meetings: z
                            .array(
                              z
                                .object({
                                  custom_keys: z
                                    .array(
                                      z.object({
                                        key: z
                                          .string()
                                          .max(64)
                                          .meta({
                                            description: 'Custom key associated with the meetinh.',
                                          })
                                          .exactOptional(),
                                        value: z
                                          .string()
                                          .max(256)
                                          .meta({
                                            description:
                                              'Value of the custom key associated with the meeting.',
                                          })
                                          .exactOptional(),
                                      }),
                                    )
                                    .max(10)
                                    .meta({
                                      description:
                                        'Custom keys and values assigned to the meeting.',
                                    })
                                    .exactOptional(),
                                  dept: z
                                    .string()
                                    .meta({ description: 'Department of the host.' })
                                    .exactOptional(),
                                  duration: z
                                    .string()
                                    .meta({ description: 'Meeting duration.' })
                                    .exactOptional(),
                                  email: z
                                    .string()
                                    .meta({ description: 'Email address of the host.' })
                                    .exactOptional(),
                                  end_time: z.iso
                                    .datetime({ offset: true })
                                    .meta({ description: 'Meeting end time.' })
                                    .exactOptional(),
                                  has_3rd_party_audio: z
                                    .boolean()
                                    .meta({
                                      description:
                                        'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
                                    })
                                    .exactOptional(),
                                  has_pstn: z
                                    .boolean()
                                    .meta({
                                      description:
                                        'Indicates whether or not the PSTN was used in the meeting.',
                                    })
                                    .exactOptional(),
                                  has_recording: z
                                    .boolean()
                                    .meta({
                                      description:
                                        'Indicates whether or not the recording feature was used in the meeting. ',
                                    })
                                    .exactOptional(),
                                  has_screen_share: z
                                    .boolean()
                                    .meta({
                                      description:
                                        'Indicates whether or not screenshare feature was used in the meeting.',
                                    })
                                    .exactOptional(),
                                  has_sip: z
                                    .boolean()
                                    .meta({
                                      description:
                                        'Indicates whether or not someone joined the meeting using SIP.',
                                    })
                                    .exactOptional(),
                                  has_video: z
                                    .boolean()
                                    .meta({
                                      description:
                                        'Indicates whether or not video was used in the meeting.',
                                    })
                                    .exactOptional(),
                                  has_voip: z
                                    .boolean()
                                    .meta({
                                      description:
                                        'Indicates whether or not VoIP was used in the meeting.',
                                    })
                                    .exactOptional(),
                                  host: z
                                    .string()
                                    .meta({ description: 'Host display name.' })
                                    .exactOptional(),
                                  id: z
                                    .union([
                                      z.bigint(),
                                      z.number().int(),
                                      z.string().regex(/^-?\d+$/),
                                    ])
                                    .transform((val) => BigInt(val))
                                    .pipe(z.int64())
                                    .meta({
                                      description:
                                        '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                                    })
                                    .exactOptional(),
                                  in_room_participants: z
                                    .int()
                                    .meta({
                                      description:
                                        'The number of Zoom Room participants in the meeting.',
                                    })
                                    .exactOptional(),
                                  participants: z
                                    .int()
                                    .meta({ description: 'Meeting participant count.' })
                                    .exactOptional(),
                                  start_time: z.iso
                                    .datetime({ offset: true })
                                    .meta({ description: 'Meeting start time.' })
                                    .exactOptional(),
                                  topic: z
                                    .string()
                                    .meta({ description: 'Meeting topic.' })
                                    .exactOptional(),
                                  user_type: z
                                    .string()
                                    .meta({ description: 'License type of the user.' })
                                    .exactOptional(),
                                  uuid: z
                                    .uuid()
                                    .meta({
                                      description:
                                        "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
                                    })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Meeting metric details.' }),
                            )
                            .meta({ description: 'Array of meeting objects.' })
                            .exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  }),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200`<br>\nZoom room returned.<br>\nOnly available for paid accounts that have enabled the Dashboard feature.',
        },
        '300': {
          description:
            '**Error Code:** `300`<br>\nThe next page token is either invalid or has expired.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get Zoom Rooms details',
      tags: ['Dashboards'],
    }),
    validator('param', z.object({ zoomroomId: z.string() })),
    validator(
      'query',
      z.object({
        from: z.iso.date(),
        to: z.iso.date(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(30)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
